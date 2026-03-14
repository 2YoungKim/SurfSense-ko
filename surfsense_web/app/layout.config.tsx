import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Image from "next/image";
import { useTranslations } from "next-intl";

function DocsTitle() {
	const t = useTranslations("navigation");
	return (
		<>
			<Image src="/icon-128.svg" alt="SurfSense" width={24} height={24} className="dark:invert" />
			{t("docs_title")}
		</>
	);
}

export const baseOptions: BaseLayoutProps = {
	nav: {
		title: <DocsTitle />,
	},
	githubUrl: "https://github.com/MODSetter/SurfSense",
};
