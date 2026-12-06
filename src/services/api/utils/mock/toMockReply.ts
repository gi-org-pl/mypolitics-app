import {
  AxiosError,
  AxiosHeaders,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

const CLIENT_ERROR_STATUS = 400;
const SERVER_ERROR_STATUS = 500;

// A reply of the mock as a reply of the network: the body as JSON text, which
// Axios reads into a new object for every request. Like the adapters of
// Axios, it rejects a status the request does not accept, with the error
// Axios gives for it.
export const toMockReply = async (
  config: InternalAxiosRequestConfig,
  status: number,
  data: unknown,
): Promise<AxiosResponse> => {
  const response: AxiosResponse = {
    data: JSON.stringify(data),
    status,
    statusText: "",
    headers: new AxiosHeaders({ "content-type": "application/json" }),
    config,
  };

  if (config.validateStatus?.(status) ?? true) return response;

  throw new AxiosError(
    `Request failed with status code ${status}`,
    status >= CLIENT_ERROR_STATUS && status < SERVER_ERROR_STATUS
      ? AxiosError.ERR_BAD_REQUEST
      : AxiosError.ERR_BAD_RESPONSE,
    config,
    undefined,
    response,
  );
};
