import { request, APIRequestContext} from "@playwright/test";
import { ENV } from "../config/env";

export async function createApiContext():Promise<APIRequestContext> {
    return await request.newContext({
        baseURL: ENV.baseURL,
        extraHTTPHeaders: {
            'Content-Type': 'application/json',
        }
    });
}