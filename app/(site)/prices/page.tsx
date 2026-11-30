import { PricesPage } from "@/components/site/pages/PricesPage";
import { enPage } from "@/lib/pages";

const page = enPage("prices", PricesPage);
export const generateMetadata = page.generateMetadata;
export default page.Page;
