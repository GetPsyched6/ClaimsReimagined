import { Policy } from "@/types";

export const policies: Policy[] = [
	{
		id: "policy-standard",
		name: "Standard Coverage",
		coverage: ["damage", "loss"],
		maxPayout: 500,
		deductible: 25,
		processingDays: 14,
	},
	{
		id: "policy-premium",
		name: "Premium Protection",
		coverage: ["damage", "loss", "delay", "non_receipt"],
		maxPayout: 2500,
		deductible: 0,
		processingDays: 7,
	},
	{
		id: "policy-enterprise",
		name: "Enterprise Shield",
		coverage: ["damage", "loss", "delay", "non_receipt", "other"],
		maxPayout: 10000,
		deductible: 0,
		processingDays: 3,
	},
];
