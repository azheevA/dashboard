import { CompanyListPage } from "../list/index";
import { CompanyCreateModal } from "../list/create-modal";

export const CompanyCreatePage = () => {
  return (
    <CompanyListPage>
      <CompanyCreateModal />
    </CompanyListPage>
  );
};
