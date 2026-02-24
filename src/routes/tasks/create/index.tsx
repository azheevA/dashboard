"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useModalForm } from "@refinedev/antd";
import { Form, Input, Modal } from "antd";

import { CREATE_TASK_MUTATION } from "./queries";

export const TasksCreatePage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const { formProps, modalProps, close } = useModalForm({
    action: "create",
    defaultVisible: true,
    meta: {
      gqlMutation: CREATE_TASK_MUTATION,
    },
  });

  const handleCancel = () => {
    close();
    router.push("/tasks");
  };

  const handleFinish = (values: any) => {
    formProps?.onFinish?.({
      ...values,
      stageId: searchParams.get("stageId")
        ? Number(searchParams.get("stageId"))
        : null,
      userIds: [],
    });
  };

  return (
    <Modal
      {...modalProps}
      onCancel={handleCancel}
      title="Добавить новую карточку"
      width={512}
    >
      <Form {...formProps} layout="vertical" onFinish={handleFinish}>
        <Form.Item label="Title" name="title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};
