import type { AppStore, TMakeStore } from '@/lib/redux/store';

export class ReduxToolKit {
  private store: AppStore | null = null;

  constructor(makeStore: TMakeStore) {
    this.initializeStore(makeStore);
  }

  private initializeStore(makeStore: TMakeStore) {
    if (!this.store) {
      this.store = makeStore();
    }
  }

  getStore(): AppStore {
    return this.store as AppStore;
  }

  async serverSideRequest<
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    TApi extends { endpoints: any },
    TEndpoint extends keyof TApi['endpoints'],
  >(
    apiSlice: TApi,
    endpoint: TEndpoint,
    arg?: Parameters<TApi['endpoints'][TEndpoint]['initiate']>[0],
  ) {
    const action = apiSlice.endpoints[endpoint].initiate(arg);
    const result = await this.getStore().dispatch(action);
    return result;
  }
}
