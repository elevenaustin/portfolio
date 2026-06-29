// src/lib/mockSupabase.ts

import { DEFAULT_PROJECTS, DEFAULT_CERTIFICATES, DEFAULT_TECH_STACK, DEFAULT_COMMENTS } from './mockData';

const subscriptions = new Set<{
  table: string;
  callback: (payload: any) => void;
}>();

function triggerRealtimeEvent(table: string, event: string, records: any[]) {
  subscriptions.forEach((sub) => {
    if (sub.table === table) {
      sub.callback({
        event,
        table,
        schema: 'public',
        new: records[0] || {},
        old: {},
      });
    }
  });
}

class MockQueryBuilder implements PromiseLike<any> {
  private table: string;
  private filters: ((item: any) => boolean)[] = [];
  private orders: { column: string; ascending: boolean }[] = [];
  private limitCount: number | null = null;
  private isSingle = false;
  private action: 'select' | 'insert' | 'update' | 'delete' = 'select';
  private payload: any = null;
  private countType: string | null = null;
  private isHead = false;

  constructor(table: string) {
    this.table = table;
  }

  private getData(): any[] {
    if (typeof window === 'undefined') return [];
    const key = `mock_${this.table}`;
    let items = localStorage.getItem(key);
    
    // Purge old project mock data cache if present
    if (items && (items.includes('QuantumCommerce') || items.includes('Quantum Commerce') || items.includes('Aetherial') || items.includes('PayzoWork'))) {
      localStorage.removeItem('mock_projects');
      localStorage.removeItem('mock_certificates');
      localStorage.removeItem('mock_tech_stack');
      localStorage.removeItem('mock_comments');
      sessionStorage.clear();
      items = null;
    }

    if (!items) {
      let defaults: any[] = [];
      if (this.table === 'projects') defaults = DEFAULT_PROJECTS;
      else if (this.table === 'certificates') defaults = DEFAULT_CERTIFICATES;
      else if (this.table === 'tech_stack') defaults = DEFAULT_TECH_STACK;
      else if (this.table === 'comments') defaults = DEFAULT_COMMENTS;

      localStorage.setItem(key, JSON.stringify(defaults));
      return defaults;
    }
    return JSON.parse(items);
  }

  private saveData(data: any[]) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(`mock_${this.table}`, JSON.stringify(data));
    }
  }

  select(columns = '*', options?: { count?: string; head?: boolean }) {
    this.action = 'select';
    if (options?.count) this.countType = options.count;
    if (options?.head) this.isHead = options.head;
    return this;
  }

  eq(column: string, value: any) {
    this.filters.push((item) => {
      if (item[column] === undefined) return false;
      if (typeof item[column] === 'number') {
        return item[column] === Number(value);
      }
      return String(item[column]) === String(value);
    });
    return this;
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orders.push({
      column,
      ascending: options?.ascending !== false,
    });
    return this;
  }

  limit(count: number) {
    this.limitCount = count;
    return this;
  }

  single() {
    this.isSingle = true;
    return this;
  }

  insert(data: any) {
    this.action = 'insert';
    this.payload = data;
    return this;
  }

  update(data: any) {
    this.action = 'update';
    this.payload = data;
    return this;
  }

  delete() {
    this.action = 'delete';
    return this;
  }

  async then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any): Promise<any> {
    try {
      const result = await this.execute();
      if (onfulfilled) return onfulfilled(result);
      return result;
    } catch (err) {
      if (onrejected) return onrejected(err);
      throw err;
    }
  }

  private async execute() {
    let data = this.getData();
    let count: number | null = null;
    let error: any = null;

    if (this.action === 'select') {
      // Apply filters
      for (const filter of this.filters) {
        data = data.filter(filter);
      }

      // Apply sorting
      for (const order of this.orders) {
        data.sort((a, b) => {
          const valA = a[order.column];
          const valB = b[order.column];
          if (valA === undefined || valB === undefined) return 0;
          if (typeof valA === 'string' && typeof valB === 'string') {
            return order.ascending ? valA.localeCompare(valB) : valB.localeCompare(valA);
          }
          if (order.column === 'created_at') {
            const timeA = new Date(valA).getTime();
            const timeB = new Date(valB).getTime();
            return order.ascending ? timeA - timeB : timeB - timeA;
          }
          return order.ascending ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
        });
      }

      if (this.countType === 'exact') {
        count = data.length;
      }

      if (this.limitCount !== null) {
        data = data.slice(0, this.limitCount);
      }

      let responseData: any = data;
      if (this.isSingle) {
        responseData = data.length > 0 ? data[0] : null;
      }

      if (this.isHead) {
        responseData = null;
      }

      return { data: responseData, error, count };
    }

    if (this.action === 'insert') {
      const recordsToInsert = Array.isArray(this.payload) ? this.payload : [this.payload];
      const newRecords = recordsToInsert.map((rec) => {
        let id: any;
        if (this.table === 'projects') {
          id = crypto.randomUUID();
        } else {
          const maxId = data.reduce((max, item) => (item.id && typeof item.id === 'number' ? Math.max(max, item.id) : max), 0);
          id = maxId + 1;
        }

        return {
          id,
          created_at: new Date().toISOString(),
          ...rec,
        };
      });

      data.push(...newRecords);
      this.saveData(data);

      setTimeout(() => {
        triggerRealtimeEvent(this.table, 'INSERT', newRecords);
      }, 50);

      let responseData: any = newRecords;
      if (this.isSingle) {
        responseData = newRecords[0];
      }

      return { data: responseData, error };
    }

    if (this.action === 'update') {
      let updatedRecords: any[] = [];
      const updatedData = data.map((item) => {
        let matches = true;
        for (const filter of this.filters) {
          if (!filter(item)) {
            matches = false;
            break;
          }
        }
        if (matches) {
          const updatedItem = {
            ...item,
            ...this.payload,
            updated_at: new Date().toISOString(),
          };
          updatedRecords.push(updatedItem);
          return updatedItem;
        }
        return item;
      });

      this.saveData(updatedData);

      if (updatedRecords.length > 0) {
        setTimeout(() => {
          triggerRealtimeEvent(this.table, 'UPDATE', updatedRecords);
        }, 50);
      }

      let responseData: any = updatedRecords;
      if (this.isSingle) {
        responseData = updatedRecords.length > 0 ? updatedRecords[0] : null;
      }

      return { data: responseData, error };
    }

    if (this.action === 'delete') {
      let deletedRecords: any[] = [];
      const keptData = data.filter((item) => {
        let matches = true;
        for (const filter of this.filters) {
          if (!filter(item)) {
            matches = false;
            break;
          }
        }
        if (matches) {
          deletedRecords.push(item);
          return false;
        }
        return true;
      });

      this.saveData(keptData);

      if (deletedRecords.length > 0) {
        setTimeout(() => {
          triggerRealtimeEvent(this.table, 'DELETE', deletedRecords);
        }, 50);
      }

      return { data: deletedRecords, error };
    }

    return { data: null, error: 'Unknown Action' };
  }
}

export function getMockSupabaseClient() {
  const getCookie = (name: string) => {
    if (typeof document === 'undefined') return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
    return null;
  };

  const setCookie = (name: string, value: string, days = 1) => {
    if (typeof document === 'undefined') return;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `; expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value || ''}${expires}; path=/`;
  };

  return {
    from: (table: string) => new MockQueryBuilder(table),

    channel: (name: string) => {
      const channelObj = {
        on(event: string, filter: { schema: string; table: string; event?: string }, callback: (payload: any) => void) {
          (channelObj as any)._table = filter.table;
          (channelObj as any)._callback = callback;
          return channelObj;
        },
        subscribe() {
          if ((channelObj as any)._table && (channelObj as any)._callback) {
            subscriptions.add({
              table: (channelObj as any)._table,
              callback: (channelObj as any)._callback,
            });
          }
          return channelObj;
        },
      };
      return channelObj as any;
    },

    removeChannel: (channel: any) => {
      if (channel && channel._callback) {
        subscriptions.forEach((sub) => {
          if (sub.callback === channel._callback) {
            subscriptions.delete(sub);
          }
        });
      }
    },

    storage: {
      from: (bucket: string) => ({
        upload: async (path: string, file: File) => {
          try {
            return new Promise<{ data: { path: string }; error: any }>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                const base64data = reader.result as string;
                if (typeof window !== 'undefined') {
                  localStorage.setItem(`mock_storage_${bucket}_${path}`, base64data);
                }
                resolve({ data: { path }, error: null });
              };
              reader.readAsDataURL(file);
            });
          } catch (err: any) {
            return { data: { path: '' }, error: err };
          }
        },

        getPublicUrl: (path: string) => {
          let publicUrl = '';
          if (typeof window !== 'undefined') {
            publicUrl = localStorage.getItem(`mock_storage_${bucket}_${path}`) || '';
            if (!publicUrl) {
              // Return original path if it's already a URL
              if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
                publicUrl = path;
              } else {
                publicUrl = `https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80`;
              }
            }
          }
          return { data: { publicUrl } };
        },

        remove: async (paths: string[]) => {
          if (typeof window !== 'undefined') {
            paths.forEach((path) => {
              localStorage.removeItem(`mock_storage_${bucket}_${path}`);
            });
          }
          return { data: null, error: null };
        },
      }),
    },

    auth: {
      signInWithPassword: async ({ email, password }: any) => {
        if (email === 'admin@local.com' && password === 'admin123') {
          setCookie('local-admin-session', 'true', 7);
          if (typeof window !== 'undefined') {
            localStorage.setItem('local-admin-user', JSON.stringify({ email }));
          }
          return {
            data: {
              user: { email, id: 'mock-admin-uid' },
              session: { user: { email, id: 'mock-admin-uid' } },
            },
            error: null,
          };
        }
        return { data: { user: null, session: null }, error: new Error('Invalid email or password') };
      },

      getSession: async () => {
        const isSessionActive = getCookie('local-admin-session') === 'true';
        if (isSessionActive) {
          const userStr = typeof window !== 'undefined' ? localStorage.getItem('local-admin-user') : null;
          const user = userStr ? JSON.parse(userStr) : { email: 'admin@local.com' };
          return {
            data: {
              session: {
                user: { ...user, id: 'mock-admin-uid' },
              },
            },
            error: null,
          };
        }
        return { data: { session: null }, error: null };
      },

      signOut: async () => {
        setCookie('local-admin-session', '', -1);
        if (typeof window !== 'undefined') {
          localStorage.removeItem('local-admin-user');
        }
        return { error: null };
      },
    },
  };
}
