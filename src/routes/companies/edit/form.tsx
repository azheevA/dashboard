"use client";
import { Edit, useForm, useSelect } from "@refinedev/antd";
import type { HttpError } from "@refinedev/core";
import type {
  GetFields,
  GetFieldsFromList,
  GetVariables,
} from "@refinedev/nestjs-query";

import { Form, Input, InputNumber, Select } from "antd";

import { CustomAvatar, SelectOptionWithAvatar } from "@/components";
import { USERS_SELECT_QUERY } from "@graphql/queries";
import type {
  BusinessType,
  CompanySize,
  Industry,
} from "@graphql/schema.types";
import type {
  UpdateCompanyMutation,
  UpdateCompanyMutationVariables,
  UsersSelectQuery,
} from "@graphql/types";

import { UPDATE_COMPANY_MUTATION } from "./queries";
import { getNameInitials } from "@utilities/get-name-initials";

export const CompanyForm = () => {
  const {
    saveButtonProps,
    formProps,
    formLoading,
    query: queryResult,
  } = useForm<
    GetFields<UpdateCompanyMutation>,
    HttpError,
    GetVariables<UpdateCompanyMutationVariables>
  >({
    redirect: false,
    meta: {
      gqlMutation: UPDATE_COMPANY_MUTATION,
    },
  });

  const { avatarUrl, name } = queryResult?.data?.data || {};

  const { selectProps: selectPropsUsers, query: queryResultUsers } = useSelect<
    GetFieldsFromList<UsersSelectQuery>
  >({
    resource: "users",
    optionLabel: "name",
    pagination: {
      mode: "off",
    },
    meta: {
      gqlQuery: USERS_SELECT_QUERY,
    },
  });

  return (
    <Edit
      isLoading={formLoading}
      saveButtonProps={saveButtonProps}
      breadcrumb={false}
    >
      <Form {...formProps} layout="vertical">
        <CustomAvatar
          shape="square"
          src={avatarUrl}
          name={getNameInitials(name || "")}
          style={{
            width: 96,
            height: 96,
            marginBottom: "24px",
          }}
        />

        <Form.Item
          label="Ответственный менеджер"
          name="salesOwnerId"
          initialValue={formProps?.initialValues?.salesOwner?.id}
        >
          <Select
            {...selectPropsUsers}
            options={
              queryResultUsers.data?.data?.map(({ id, name, avatarUrl }) => ({
                value: id,
                label: (
                  <SelectOptionWithAvatar
                    name={name}
                    avatarUrl={avatarUrl ?? undefined}
                  />
                ),
              })) ?? []
            }
          />
        </Form.Item>

        <Form.Item label="Размер компании" name="companySize">
          <Select options={companySizeOptions} />
        </Form.Item>

        <Form.Item label="Общая выручка" name="totalRevenue">
          <InputNumber
            autoFocus
            addonBefore={"$"}
            min={0}
            placeholder="0,00"
            formatter={(value) =>
              `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            }
          />
        </Form.Item>

        <Form.Item label="Отрасль" name="industry">
          <Select options={industryOptions} />
        </Form.Item>

        <Form.Item label="Тип бизнеса" name="businessType">
          <Select options={businessTypeOptions} />
        </Form.Item>

        <Form.Item label="Страна" name="country">
          <Input placeholder="Страна" />
        </Form.Item>

        <Form.Item label="Сайт" name="website">
          <Input placeholder="Сайт" />
        </Form.Item>
      </Form>
    </Edit>
  );
};

const companySizeOptions: {
  label: string;
  value: CompanySize;
}[] = [
  { label: "Корпорация", value: "ENTERPRISE" },
  { label: "Крупная", value: "LARGE" },
  { label: "Средняя", value: "MEDIUM" },
  { label: "Малый бизнес", value: "SMALL" },
];

const industryOptions: {
  label: string;
  value: Industry;
}[] = [
  { label: "Аэрокосмическая отрасль", value: "AEROSPACE" },
  { label: "Сельское хозяйство", value: "AGRICULTURE" },
  { label: "Автомобилестроение", value: "AUTOMOTIVE" },
  { label: "Химическая промышленность", value: "CHEMICALS" },
  { label: "Строительство", value: "CONSTRUCTION" },
  { label: "Оборонная промышленность", value: "DEFENSE" },
  { label: "Образование", value: "EDUCATION" },
  { label: "Энергетика", value: "ENERGY" },
  { label: "Финансовые услуги", value: "FINANCIAL_SERVICES" },
  { label: "Пищевая промышленность", value: "FOOD_AND_BEVERAGE" },
  { label: "Государственный сектор", value: "GOVERNMENT" },
  { label: "Здравоохранение", value: "HEALTHCARE" },
  { label: "Гостиничный бизнес", value: "HOSPITALITY" },
  { label: "Промышленное производство", value: "INDUSTRIAL_MANUFACTURING" },
  { label: "Страхование", value: "INSURANCE" },
  { label: "Биотехнологии", value: "LIFE_SCIENCES" },
  { label: "Логистика", value: "LOGISTICS" },
  { label: "Медиа", value: "MEDIA" },
  { label: "Горнодобывающая промышленность", value: "MINING" },
  { label: "Некоммерческие организации", value: "NONPROFIT" },
  { label: "Другое", value: "OTHER" },
  { label: "Фармацевтика", value: "PHARMACEUTICALS" },
  { label: "Профессиональные услуги", value: "PROFESSIONAL_SERVICES" },
  { label: "Недвижимость", value: "REAL_ESTATE" },
  { label: "Розничная торговля", value: "RETAIL" },
  { label: "Технологии", value: "TECHNOLOGY" },
  { label: "Телекоммуникации", value: "TELECOMMUNICATIONS" },
  { label: "Транспорт", value: "TRANSPORTATION" },
  { label: "Коммунальные услуги", value: "UTILITIES" },
];

const businessTypeOptions: {
  label: string;
  value: BusinessType;
}[] = [
  { label: "B2B (бизнес для бизнеса)", value: "B2B" },
  { label: "B2C (бизнес для клиентов)", value: "B2C" },
  { label: "B2G (бизнес для государства)", value: "B2G" },
];
