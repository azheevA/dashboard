"use client";

import { useParams } from "next/navigation";

import { FilterDropdown, useTable } from "@refinedev/antd";
import type { GetFieldsFromList } from "@refinedev/nestjs-query";

import {
  MailOutlined,
  PhoneOutlined,
  SearchOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Button, Card, Input, Select, Space, Table } from "antd";

import { ContactStatusTag, CustomAvatar, Text } from "@/components";
import type { CompanyContactsTableQuery } from "@graphql/types";

import { COMPANY_CONTACTS_TABLE_QUERY } from "./queries";

type Contact = GetFieldsFromList<CompanyContactsTableQuery>;

export const CompanyContactsTable = () => {
  const params = useParams();

  const { tableProps } = useTable<Contact>({
    resource: "contacts",
    syncWithLocation: false,

    sorters: {
      initial: [
        {
          field: "createdAt",
          order: "desc",
        },
      ],
    },

    filters: {
      initial: [
        {
          field: "jobTitle",
          value: "",
          operator: "contains",
        },
        {
          field: "name",
          value: "",
          operator: "contains",
        },
        {
          field: "status",
          value: undefined,
          operator: "in",
        },
      ],
      permanent: [
        {
          field: "company.id",
          operator: "eq",
          value: params?.id as string,
        },
      ],
    },

    meta: {
      gqlQuery: COMPANY_CONTACTS_TABLE_QUERY,
    },
  });

  return (
    <Card
      headStyle={{ borderBottom: "1px solid #D9D9D9", marginBottom: "1px" }}
      bodyStyle={{ padding: 0 }}
      title={
        <Space size="middle">
          <TeamOutlined />
          <Text>Контакты</Text>
        </Space>
      }
      extra={
        <>
          <Text className="tertiary">Всего контактов: </Text>
          <Text strong>
            {tableProps?.pagination !== false && tableProps.pagination?.total}
          </Text>
        </>
      }
    >
      <Table
        {...tableProps}
        rowKey="id"
        pagination={{ ...tableProps.pagination, showSizeChanger: false }}
      >
        <Table.Column<Contact>
          title="Имя"
          dataIndex="name"
          render={(_, record) => (
            <Space>
              <CustomAvatar name={record.name} src={record.avatarUrl} />
              <Text style={{ whiteSpace: "nowrap" }}>{record.name}</Text>
            </Space>
          )}
          filterIcon={<SearchOutlined />}
          filterDropdown={(props) => (
            <FilterDropdown {...props}>
              <Input placeholder="Поиск по имени" />
            </FilterDropdown>
          )}
        />
        <Table.Column
          title="Должность"
          dataIndex="jobTitle"
          filterIcon={<SearchOutlined />}
          filterDropdown={(props) => (
            <FilterDropdown {...props}>
              <Input placeholder="Поиск по должности" />
            </FilterDropdown>
          )}
        />
        <Table.Column<Contact>
          title="Этап"
          dataIndex="status"
          render={(_, record) => <ContactStatusTag status={record.status} />}
          filterDropdown={(props) => (
            <FilterDropdown {...props}>
              <Select
                style={{ width: "200px" }}
                mode="multiple"
                placeholder="Выберите этап"
                options={statusOptions}
              />
            </FilterDropdown>
          )}
        />
        <Table.Column<Contact>
          dataIndex="id"
          width={112}
          render={(_, record) => (
            <Space>
              <Button
                size="small"
                href={`mailto:${record.email}`}
                icon={<MailOutlined />}
              />
              <Button
                size="small"
                href={`tel:${record.phone}`}
                icon={<PhoneOutlined />}
              />
            </Space>
          )}
        />
      </Table>
    </Card>
  );
};

const statusOptions: { label: string; value: Contact["status"] }[] = [
  { label: "Новый", value: "NEW" },
  { label: "Квалифицирован", value: "QUALIFIED" },
  { label: "Неквалифицирован", value: "UNQUALIFIED" },
  { label: "Выигран", value: "WON" },
  { label: "Переговоры", value: "NEGOTIATION" },
  { label: "Проигран", value: "LOST" },
  { label: "Заинтересован", value: "INTERESTED" },
  { label: "Связались", value: "CONTACTED" },
  { label: "Потерян", value: "CHURNED" },
];
