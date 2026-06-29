// src/lib/mockSupabaseServer.ts

import { cookies } from "next/headers";
import { DEFAULT_PROJECTS, DEFAULT_CERTIFICATES, DEFAULT_TECH_STACK, DEFAULT_COMMENTS } from './mockData';

class ServerMockQueryBuilder implements PromiseLike<any> {
  private table: string;
  private filters: ((item: any) => boolean)[] = [];
  private orders: { column: string; ascending: boolean }[] = [];
  private limitCount: number | null = null;
  private isSingle = false;

  constructor(table: string) {
    this.table = table;
  }

  private getData(): any[] {
    if (this.table === 'projects') return DEFAULT_PROJECTS;
    if (this.table === 'certificates') return DEFAULT_CERTIFICATES;
    if (this.table === 'tech_stack') return DEFAULT_TECH_STACK;
    if (this.table === 'comments') return DEFAULT_COMMENTS;
    return [];
  }

  select(columns = '*', options?: { count?: string; head?: boolean }) {
    return this;
  }

  eq(column: string, value: any) {
    this.filters.push((item) => String(item[column]) === String(value));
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

    for (const filter of this.filters) {
      data = data.filter(filter);
    }

    let responseData: any = data;
    if (this.isSingle) {
      responseData = data.length > 0 ? data[0] : null;
    }

    return { data: responseData, error: null, count: data.length };
  }
}

export async function getMockSupabaseServerClient() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("local-admin-session")?.value;

  return {
    from: (table: string) => new ServerMockQueryBuilder(table),
    auth: {
      getSession: async () => {
        if (sessionCookie === 'true') {
          return {
            data: {
              session: {
                user: { email: 'admin@local.com', id: 'mock-admin-uid' },
              },
            },
            error: null,
          };
        }
        return { data: { session: null }, error: null };
      },
    },
  };
}
