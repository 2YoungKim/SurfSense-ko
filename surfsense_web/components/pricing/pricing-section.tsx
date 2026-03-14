"use client";

import { useTranslations } from "next-intl";
import { Pricing } from "@/components/pricing";

function PricingBasic() {
	const t = useTranslations("pricing");

	const demoPlans = [
		{
			name: t("plan_free_name"),
			price: "0",
			yearlyPrice: "0",
			period: "",
			billingText: "",
			features: [
				t("plan_free_feature_1"),
				t("plan_free_feature_2"),
				t("plan_free_feature_3"),
				t("plan_free_feature_4"),
				t("plan_free_feature_5"),
			],
			description: "",
			buttonText: t("get_started"),
			href: "/login",
			isPopular: false,
		},
		{
			name: t("plan_pro_name_new"),
			price: "0",
			yearlyPrice: "0",
			period: "",
			billingText: t("free_during_beta"),
			features: [
				t("plan_pro_feature_1_new"),
				t("plan_pro_feature_2_new"),
				t("plan_pro_feature_3_new"),
				t("plan_pro_feature_4_new"),
			],
			description: "",
			buttonText: t("get_started"),
			href: "/login",
			isPopular: true,
		},
		{
			name: t("plan_enterprise_name_new"),
			price: t("plan_enterprise_price_new"),
			yearlyPrice: t("plan_enterprise_price_new"),
			period: "",
			billingText: "",
			features: [
				t("plan_enterprise_feature_1_new"),
				t("plan_enterprise_feature_2_new"),
				t("plan_enterprise_feature_3_new"),
				t("plan_enterprise_feature_4_new"),
				t("plan_enterprise_feature_5_new"),
				t("plan_enterprise_feature_6_new"),
				t("plan_enterprise_feature_7_new"),
				t("plan_enterprise_feature_8_new"),
			],
			description: t("plan_enterprise_desc_new"),
			buttonText: t("contact_sales"),
			href: "/contact",
			isPopular: false,
		},
	];

	return (
		<Pricing plans={demoPlans} title={t("title")} description={t("subtitle")} />
	);
}

export default PricingBasic;
