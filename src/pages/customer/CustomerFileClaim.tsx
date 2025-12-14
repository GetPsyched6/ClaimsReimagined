import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Image } from "@/components/ui/image";
import { useAuth } from "@/contexts/AuthContext";
import { getShipmentById } from "@/mock-data/shipments";
import { createClaim } from "@/mock-data/claims";
import { formatDate, formatCurrency, generateId } from "@/lib/utils";
import { ClaimType, Evidence } from "@/types";
import {
	ArrowLeft,
	Package,
	AlertTriangle,
	ImagePlus,
	X,
	Check,
	PackageX,
	Search,
	Clock,
	HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const claimTypes: {
	value: ClaimType;
	label: string;
	description: string;
	icon: typeof Package;
}[] = [
	{
		value: "damage",
		label: "Item Damaged",
		description: "Product arrived broken or damaged",
		icon: AlertTriangle,
	},
	{
		value: "loss",
		label: "Package Lost",
		description: "Package never arrived or went missing",
		icon: PackageX,
	},
	{
		value: "non_receipt",
		label: "Not Received",
		description: "Marked delivered but I didn't get it",
		icon: Search,
	},
	{
		value: "delay",
		label: "Severely Delayed",
		description: "Package is significantly late",
		icon: Clock,
	},
	{
		value: "other",
		label: "Other Issue",
		description: "Something else is wrong",
		icon: HelpCircle,
	},
];

export function CustomerFileClaim() {
	const { shipmentId } = useParams();
	const navigate = useNavigate();
	const { user } = useAuth();
	const shipment = getShipmentById(shipmentId || "");

	const [step, setStep] = useState(1);
	const [selectedType, setSelectedType] = useState<ClaimType | null>(null);
	const [selectedItems, setSelectedItems] = useState<string[]>([]);
	const [description, setDescription] = useState("");
	const [images, setImages] = useState<string[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);

	if (!shipment) {
		return (
			<div className="flex flex-col items-center justify-center py-12 text-center">
				<Package className="h-12 w-12 text-surface-300" />
				<p className="mt-4 text-lg font-medium text-surface-900 dark:text-white">
					Order not found
				</p>
				<Link to="/app/customer/shipments">
					<Button variant="outline" className="mt-4">
						Back to Orders
					</Button>
				</Link>
			</div>
		);
	}

	const handleImageUpload = () => {
		// Simulate adding a placeholder image
		const placeholders = [
			"/mock-images/evidence/damage-1.jpg",
			"/mock-images/evidence/damage-2.jpg",
			"/mock-images/evidence/damage-3.jpg",
		];
		if (images.length < 5) {
			setImages([...images, placeholders[images.length % placeholders.length]]);
		}
	};

	const removeImage = (index: number) => {
		setImages(images.filter((_, i) => i !== index));
	};

	const toggleItem = (itemId: string) => {
		setSelectedItems((prev) =>
			prev.includes(itemId)
				? prev.filter((id) => id !== itemId)
				: [...prev, itemId]
		);
	};

	const handleSubmit = async () => {
		if (!selectedType) return;

		setIsSubmitting(true);

		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 1500));

		// Calculate claim value from selected items
		const claimValue = shipment.items
			.filter((i) => selectedItems.includes(i.id))
			.reduce((sum, i) => sum + i.price * i.quantity, 0);

		// Create evidence array from uploaded images (only for damage claims)
		const evidence: Evidence[] =
			selectedType === "damage"
				? images.map((url, idx) => ({
						id: generateId(),
						type: "image" as const,
						url,
						description: `Damage photo ${idx + 1}`,
						uploadedAt: new Date().toISOString(),
						uploadedBy: "customer",
				  }))
				: [];

		// Create the actual claim
		const newClaim = createClaim({
			shipmentId: shipment.id,
			trackingNumber: shipment.trackingNumber,
			type: selectedType,
			claimValue,
			description:
				description ||
				`${selectedType.replace("_", " ")} issue reported by customer`,
			customerId: user?.id || "user-customer-1",
			shipperId: shipment.shipperId || "shipper-001",
			shipperName: shipment.shipperName || "TechFlow Electronics",
			evidence,
		});

		// Navigate to the new claim detail page
		navigate(`/app/customer/claims/${newClaim.id}`);
	};

	const canProceed = () => {
		if (step === 1) return selectedType !== null;
		if (step === 2) return selectedItems.length > 0;
		if (step === 3)
			return (
				description.length > 10 ||
				selectedType === "loss" ||
				selectedType === "non_receipt"
			);
		return true;
	};

	return (
		<div className="max-w-3xl mx-auto space-y-6">
			{/* Header */}
			<div>
				<Link
					to={`/app/customer/shipments/${shipmentId}`}
					className="inline-flex items-center gap-1 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white mb-2"
				>
					<ArrowLeft className="h-4 w-4" />
					Back to Order
				</Link>
				<h1 className="text-2xl font-bold text-surface-900 dark:text-white">
					Report an Issue
				</h1>
				<p className="mt-1 text-surface-500">
					Order {shipment.orderNumber} • {shipment.items.length} item
					{shipment.items.length > 1 ? "s" : ""}
				</p>
			</div>

			{/* Progress Steps */}
			<div className="flex items-center gap-2">
				{[1, 2, 3, 4].map((s) => (
					<div key={s} className="flex items-center">
						<div
							className={cn(
								"h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
								step === s && "bg-primary-500 text-white",
								step > s && "bg-success-500 text-white",
								step < s &&
									"bg-surface-200 dark:bg-surface-700 text-surface-500"
							)}
						>
							{step > s ? <Check className="h-4 w-4" /> : s}
						</div>
						{s < 4 && (
							<div
								className={cn(
									"w-12 h-0.5 mx-1",
									step > s
										? "bg-success-500"
										: "bg-surface-200 dark:bg-surface-700"
								)}
							/>
						)}
					</div>
				))}
			</div>

			{/* Step Content */}
			<Card>
				<CardContent className="p-6">
					{/* Step 1: Select Issue Type */}
					{step === 1 && (
						<div className="space-y-4">
							<div>
								<h2 className="text-lg font-semibold text-surface-900 dark:text-white">
									What's the issue?
								</h2>
								<p className="text-sm text-surface-500 mt-1">
									Select the option that best describes your problem
								</p>
							</div>
							<div className="grid gap-3">
								{claimTypes.map((type) => {
									const Icon = type.icon;
									return (
										<button
											key={type.value}
											onClick={() => setSelectedType(type.value)}
											className={cn(
												"flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all",
												selectedType === type.value
													? "border-primary-500 bg-primary-500/5"
													: "border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600"
											)}
										>
											<div
												className={cn(
													"h-10 w-10 rounded-lg flex items-center justify-center",
													selectedType === type.value
														? "bg-primary-500/20 text-primary-500"
														: "bg-surface-100 dark:bg-surface-800 text-surface-500"
												)}
											>
												<Icon className="h-5 w-5" />
											</div>
											<div>
												<p className="font-medium text-surface-900 dark:text-white">
													{type.label}
												</p>
												<p className="text-sm text-surface-500">
													{type.description}
												</p>
											</div>
											{selectedType === type.value && (
												<div className="ml-auto">
													<div className="h-6 w-6 rounded-full bg-primary-500 flex items-center justify-center">
														<Check className="h-4 w-4 text-white" />
													</div>
												</div>
											)}
										</button>
									);
								})}
							</div>
						</div>
					)}

					{/* Step 2: Select Items */}
					{step === 2 && (
						<div className="space-y-4">
							<div>
								<h2 className="text-lg font-semibold text-surface-900 dark:text-white">
									Which items are affected?
								</h2>
								<p className="text-sm text-surface-500 mt-1">
									Select all items that have an issue
								</p>
							</div>
							<div className="space-y-3">
								{shipment.items.map((item) => (
									<button
										key={item.id}
										onClick={() => toggleItem(item.id)}
										className={cn(
											"flex items-center gap-4 p-4 rounded-xl border-2 w-full text-left transition-all",
											selectedItems.includes(item.id)
												? "border-primary-500 bg-primary-500/5"
												: "border-surface-200 dark:border-surface-700 hover:border-surface-300"
										)}
									>
										<div className="h-16 w-16 rounded-lg overflow-hidden bg-surface-100 dark:bg-surface-800 flex-shrink-0">
											<Image
												src={item.image}
												alt={item.name}
												className="h-full w-full object-cover"
												fallbackText={item.name.substring(0, 2).toUpperCase()}
											/>
										</div>
										<div className="flex-1 min-w-0">
											<p className="font-medium text-surface-900 dark:text-white truncate">
												{item.name}
											</p>
											<p className="text-sm text-surface-500">
												Qty: {item.quantity}
											</p>
										</div>
										<div className="text-right">
											<p className="font-medium text-surface-900 dark:text-white">
												{formatCurrency(item.price * item.quantity)}
											</p>
										</div>
										<div
											className={cn(
												"h-6 w-6 rounded-full border-2 flex items-center justify-center flex-shrink-0",
												selectedItems.includes(item.id)
													? "border-primary-500 bg-primary-500"
													: "border-surface-300 dark:border-surface-600"
											)}
										>
											{selectedItems.includes(item.id) && (
												<Check className="h-4 w-4 text-white" />
											)}
										</div>
									</button>
								))}
							</div>
						</div>
					)}

					{/* Step 3: Details & Evidence */}
					{step === 3 && (
						<div className="space-y-6">
							<div>
								<h2 className="text-lg font-semibold text-surface-900 dark:text-white">
									Tell us more
								</h2>
								<p className="text-sm text-surface-500 mt-1">
									Help us understand what happened
								</p>
							</div>

							<div className="space-y-2">
								<Label htmlFor="description">Description</Label>
								<textarea
									id="description"
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder={
										selectedType === "damage"
											? "Describe the damage you received (e.g., box was crushed, item cracked)"
											: selectedType === "loss"
											? "When did you expect the package? Any updates from carrier?"
											: "Please describe the issue in detail"
									}
									className="flex min-h-[120px] w-full rounded-lg border-2 border-surface-200 bg-white px-4 py-3 text-sm placeholder:text-surface-400 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10 dark:border-surface-700 dark:bg-surface-900"
								/>
							</div>

							{selectedType === "damage" && (
								<div className="space-y-3">
									<Label>Photos (optional but recommended)</Label>
									<div className="flex flex-wrap gap-3">
										{images.map((img, idx) => (
											<div
												key={idx}
												className="relative h-20 w-20 rounded-lg overflow-hidden bg-surface-100 dark:bg-surface-800"
											>
												<Image
													src={img}
													alt={`Evidence ${idx + 1}`}
													className="h-full w-full object-cover"
												/>
												<button
													onClick={() => removeImage(idx)}
													className="absolute top-1 right-1 h-5 w-5 rounded-full bg-surface-900/80 text-white flex items-center justify-center hover:bg-surface-900"
												>
													<X className="h-3 w-3" />
												</button>
											</div>
										))}
										{images.length < 5 && (
											<button
												onClick={handleImageUpload}
												className="h-20 w-20 rounded-lg border-2 border-dashed border-surface-300 dark:border-surface-600 flex flex-col items-center justify-center text-surface-400 hover:border-primary-500 hover:text-primary-500 transition-colors"
											>
												<ImagePlus className="h-5 w-5" />
												<span className="text-xs mt-1">Add</span>
											</button>
										)}
									</div>
									<p className="text-xs text-surface-500">
										Add up to 5 photos of the damage or packaging
									</p>
								</div>
							)}
						</div>
					)}

					{/* Step 4: Review & Submit */}
					{step === 4 && (
						<div className="space-y-6">
							<div>
								<h2 className="text-lg font-semibold text-surface-900 dark:text-white">
									Review your claim
								</h2>
								<p className="text-sm text-surface-500 mt-1">
									Please confirm the details are correct
								</p>
							</div>

							<div className="rounded-xl bg-surface-50 dark:bg-surface-800/50 p-4 space-y-4">
								<div className="flex justify-between">
									<span className="text-surface-500">Issue Type</span>
									<span className="font-medium text-surface-900 dark:text-white capitalize">
										{selectedType?.replace("_", " ")}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-surface-500">Affected Items</span>
									<span className="font-medium text-surface-900 dark:text-white">
										{selectedItems.length} item
										{selectedItems.length > 1 ? "s" : ""}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-surface-500">Claim Value</span>
									<span className="font-medium text-surface-900 dark:text-white">
										{formatCurrency(
											shipment.items
												.filter((i) => selectedItems.includes(i.id))
												.reduce((sum, i) => sum + i.price * i.quantity, 0)
										)}
									</span>
								</div>
								{description && (
									<div className="border-t border-surface-200 dark:border-surface-700 pt-4">
										<span className="text-surface-500 text-sm">
											Description
										</span>
										<p className="mt-1 text-surface-900 dark:text-white">
											{description}
										</p>
									</div>
								)}
								{images.length > 0 && (
									<div className="border-t border-surface-200 dark:border-surface-700 pt-4">
										<span className="text-surface-500 text-sm">
											Evidence Photos
										</span>
										<div className="flex gap-2 mt-2">
											{images.map((img, idx) => (
												<div
													key={idx}
													className="h-12 w-12 rounded-lg overflow-hidden"
												>
													<Image
														src={img}
														alt=""
														className="h-full w-full object-cover"
													/>
												</div>
											))}
										</div>
									</div>
								)}
							</div>

							<div className="rounded-xl bg-primary-500/10 p-4">
								<p className="text-sm text-primary-700 dark:text-primary-300">
									<strong>What happens next?</strong>
									<br />
									We'll review your claim and get back to you within 24-48
									hours. You can track the progress in your Claims section.
								</p>
							</div>
						</div>
					)}
				</CardContent>
			</Card>

			{/* Navigation */}
			<div className="flex justify-between">
				<Button
					variant="outline"
					onClick={() =>
						step === 1
							? navigate(`/app/customer/shipments/${shipmentId}`)
							: setStep(step - 1)
					}
				>
					{step === 1 ? "Cancel" : "Back"}
				</Button>

				{step < 4 ? (
					<Button onClick={() => setStep(step + 1)} disabled={!canProceed()}>
						Continue
					</Button>
				) : (
					<Button onClick={handleSubmit} disabled={isSubmitting}>
						{isSubmitting ? "Submitting..." : "Submit Claim"}
					</Button>
				)}
			</div>
		</div>
	);
}
