import { PricesPage } from "@/components/site/pages/PricesPage";
import { localizedPage } from "@/lib/pages";

const page = localizedPage("prices", PricesPage);
export const generateMetadata = page.generateMetadata;
export default page.Page;
