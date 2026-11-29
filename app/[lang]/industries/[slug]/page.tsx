import { localizedDetailRoute } from "@/lib/detail-routes";

const route = localizedDetailRoute("industries");
// No dynamicParams = false: self-hosted Next 15 then answers 404 after an on-demand revalidation. Unknown slugs
// still 404 through notFound() in lib/detail-routes.tsx.
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
