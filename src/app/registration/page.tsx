"use client";

import { Form, Input, Button } from "antd";
import { useRegister } from "@refinedev/core";
import { useState } from "react";

export default function RegistrationPage() {
  const { mutate } = useRegister();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: any) => {
    setLoading(true);

    mutate(values, {
      onSettled: () => {
        setLoading(false);
      },
    });
  };

  return (
    <div style={{ maxWidth: 400, margin: "100px auto" }}>
      <h2>Registration</h2>

      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="email" label="Email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true }]}
        >
          <Input.Password />
        </Form.Item>

        <Button type="primary" htmlType="submit" block loading={loading}>
          Register
        </Button>
      </Form>
    </div>
  );
}
