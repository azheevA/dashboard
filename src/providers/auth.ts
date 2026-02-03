import { AuthProvider } from "@refinedev/core"; // временно добавлено authProvider вместо AuthBindings
import { API_URL, dataProvider } from "./data";

export const authCredentials = {
  email: "sazheev@gmail.com",
  password: "demopassword",
};

export const authProvider: AuthProvider = {
  login: async ({ email }: { email: string }) => {
    try {
      const { data } = await dataProvider.custom({
        url: API_URL,
        method: "post",
        headers: {},
        meta: {
          variables: { email },
          rawQuery: `
                        mutation Login($email: String!) {
                            login(loginInput: {email: $email}) {
                                accessToken
                            }
                        }
                    `,
        },
      });
      localStorage.setItem("access-token", data.login.accessToken);
      return {
        success: true,
        redirectTo: "/",
      };
    } catch (e) {
      const error = e as Error;
      return {
        success: false,
        error: {
          message: "message" in error ? error.message : "Login failed",
          name: "name" in error ? error.name : "Invalid email or password",
        },
      };
    }
  },
  logout: async () => {
    localStorage.removeItem("access-token");
    return {
      success: true,
      redirectTo: "/login",
    };
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onError: async (error: any) => {
    if (error.statusCode === "UNAUTHENTICATED") {
      return {
        logout: true,
        ...error,
      };
    }
    return { error };
  },
  check: async () => {
    const accessToken = localStorage.getItem("access-token");
    try {
      await dataProvider.custom({
        url: API_URL,
        method: "post",
        headers: accessToken
          ? {
              Authorization: `Bearer ${accessToken}`,
            }
          : {},
        meta: {
          rawQuery: `
                        query Me {
                            me {
                                name
                            }
                        }
                    `,
        },
      });
      return {
        authenticated: true,
        redirectTo: "/",
      };
    } catch {
      return {
        authenticated: false,
        redirectTo: "/login",
      };
    }
  },
  getIdentity: async () => {
    const accessToken = localStorage.getItem("access-token");
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data } = await dataProvider.custom<{ me: any }>({
        url: API_URL,
        method: "post",
        headers: accessToken
          ? {
              Authorization: `Bearer ${accessToken}`,
            }
          : {},
        meta: {
          rawQuery: `
                        query Me {
                            me {
                                id
                                name
                                email
                                phone
                                jobTitle
                                timezone
                                avatarUrl
                            }
                        }
                    `,
        },
      });
      return data.me;
    } catch {
      return undefined;
    }
  },
};
