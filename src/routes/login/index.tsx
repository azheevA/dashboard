import { AuthPage, ThemedTitle as ThemedTitleV2 } from "@refinedev/antd";

import { authCredentials } from "@/providers";
import { Button } from "antd";
import Link from "next/link";

export const LoginPage = () => {
  return (
    <>
      <AuthPage
        type="login"
        registerLink={false}
        forgotPasswordLink={false}
        title={<ThemedTitleV2 collapsed={false} text="Refine Project" />}
        formProps={{
          initialValues: authCredentials,
        }}
      />
      <Link href="/registration">
        <Button type="link">Don&apos;t have an account? Register</Button>
      </Link>
    </>
  );
};
