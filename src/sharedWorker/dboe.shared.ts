import { add } from "./add";
import { countLive } from "./count";
import { getAll } from "./getAll";
import { getEntity } from "./getEntity";
import { start } from "./start";

if (!("SharedWorkerGlobalScope" in self && self instanceof SharedWorkerGlobalScope)) {
  throw new Error("Not running in SharedWorkerGlobalScope");
}

self.onconnect = ({ ports: [port] }: MessageEvent) => {
  port.onmessage = (event: MessageEvent<APIRequest<any>>) => {
    const [remotePort] = event.ports;
    async function handleRequest({ name, data }: APIRequest<any>, handlers: Handlers) {
      try {
        const handler = handlers[name];
        if (!handler) {
          throw new Error(`Handler for ${name} not found`);
        }

        handler({ port: remotePort, data });
      } catch (error) {
        remotePort.postMessage({ error });
      }
    }

    void handleRequest(event.data, handlers);
  };
  port.postMessage({ success: true });
};

export type HandlerProps<Data extends Record<string, unknown> | null> = {
  port: MessagePort;
  data: Data;
};

export type EmptyData = Record<string, never>;

export type Handler<
  P extends Record<string, unknown> | null,
  R extends Record<string, unknown> | void,
> = ({ port, data }: HandlerProps<P>) => R;

type Handlers = Record<string, Handler<any, any>>;

const handlers = {
  start,
  add,
  getAll,
  getEntity,
  countLive,
} as const satisfies Handlers;

type APIRequest<H extends Handlers> = {
  [N in keyof H]: {
    name: N;
    data: Parameters<H[N]>[0]["data"];
  };
}[keyof H];

export type APIRequestH = APIRequest<typeof handlers>;
