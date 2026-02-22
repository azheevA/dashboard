"use client";
import { useModalForm, useSelect } from "@refinedev/antd";
import { type HttpError, useGo } from "@refinedev/core";
import type {
  GetFields,
  GetFieldsFromList,
  GetVariables,
} from "@refinedev/nestjs-query";

import { Form, Input, Modal, Select } from "antd";
import type {
  CreateCompanyMutation,
  CreateCompanyMutationVariables,
  UsersSelectQuery,
} from "@graphql/types";

import { CREATE_COMPANY_MUTATION } from "./queries";
import { USERS_SELECT_QUERY } from "@graphql/queries";
import { SelectOptionWithAvatar } from "@components";

export const CompanyCreateModal = () => {
  const go = useGo();

  const goToListPage = () => {
    go({
      to: { resource: "companies", action: "list" },
      options: {
        keepQuery: true,
      },
      type: "replace",
    });
  };

  const { formProps, modalProps } = useModalForm<
    GetFields<CreateCompanyMutation>,
    HttpError,
    GetVariables<CreateCompanyMutationVariables>
  >({
    action: "create",
    defaultVisible: true,
    resource: "companies",
    redirect: false,
    mutationMode: "pessimistic",
    onMutationSuccess: goToListPage,
    meta: {
      gqlMutation: CREATE_COMPANY_MUTATION,
    },
  });

  const { selectProps, query: queryResult } = useSelect<
    GetFieldsFromList<UsersSelectQuery>
  >({
    resource: "users",
    meta: {
      gqlQuery: USERS_SELECT_QUERY,
    },
    optionLabel: "name",
    pagination: {
      mode: "server",
    },
  });

  return (
    <Modal
      {...modalProps}
      mask={true}
      forceRender
      onCancel={goToListPage}
      title="Добавить новую компанию"
      width={512}
    >
      <Form {...formProps} layout="vertical">
        <Form.Item
          label="Название компании"
          name="name"
          rules={[
            {
              required: true,
              message: "Пожалуйста, введите название компании",
            },
          ]}
        >
          <Input placeholder="Введите название компании" />
        </Form.Item>

        <Form.Item
          label="Ответственный менеджер"
          name="salesOwnerId"
          rules={[
            { required: true, message: "Пожалуйста, выберите менеджера" },
          ]}
        >
          <Select
            placeholder="Выберите пользователя"
            {...selectProps}
            options={
              queryResult.data?.data?.map((user) => ({
                value: user.id,
                label: (
                  <SelectOptionWithAvatar
                    name={user.name}
                    avatarUrl={user.avatarUrl ?? undefined}
                  />
                ),
              })) ?? []
            }
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
