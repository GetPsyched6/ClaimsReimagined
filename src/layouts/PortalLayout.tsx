import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
	Sun,
	Moon,
	Search,
	LogOut,
	User,
	Settings,
	Menu,
	X,
	Home,
	Package,
	FileText,
	BarChart3,
	AlertTriangle,
	Zap,
	Layers,
	Wrench,
	ClipboardList,
	TrendingUp,
	Target,
	Activity,
} from "lucide-react";
import { useState } from "react";
import { UserRole } from "@/types";

interface NavItem {
	label: string;
	href: string;
	icon: React.ElementType;
}

const navigationByRole: Record<UserRole, NavItem[]> = {
	CUSTOMER: [
		{ label: "Home", href: "/app/customer", icon: Home },
		{ label: "Shipments", href: "/app/customer/shipments", icon: Package },
		{ label: "Claims", href: "/app/customer/claims", icon: FileText },
	],
	SHIPPER: [
		{ label: "Overview", href: "/app/shipper", icon: Home },
		{ label: "Claims", href: "/app/shipper/claims", icon: FileText },
		{ label: "Insights", href: "/app/shipper/insights", icon: BarChart3 },
		{ label: "Packaging", href: "/app/shipper/packaging", icon: Package },
	],
	ADMIN: [
		{ label: "Claims Queue", href: "/app/admin", icon: ClipboardList },
		{ label: "Analytics", href: "/app/admin/analytics", icon: TrendingUp },
		{ label: "Policy Hub", href: "/app/admin/policies", icon: Layers },
		{ label: "Evolution", href: "/app/admin/evolution", icon: Target },
		{
			label: "Hotspots",
			href: "/app/admin/evolution/hotspots",
			icon: Activity,
		},
		{ label: "Actions", href: "/app/admin/evolution/actions", icon: Wrench },
	],
};

export function PortalLayout() {
	const { user, logout } = useAuth();
	const { theme, toggleTheme } = useTheme();
	const location = useLocation();
	const navigate = useNavigate();
	const [searchQuery, setSearchQuery] = useState("");
	const [sidebarOpen, setSidebarOpen] = useState(false);

	if (!user) return null;

	const navItems = navigationByRole[user.role] || [];

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	const portalName =
		user.role === "CUSTOMER"
			? "Customer Portal"
			: user.role === "SHIPPER"
			? "Shipper Portal"
			: "Admin Portal";

	return (
		<div className="min-h-screen bg-surface-50 dark:bg-surface-950">
			{/* Sidebar */}
			<aside
				className={cn(
					"fixed inset-y-0 left-0 z-50 w-64 transform bg-white border-r border-surface-200 transition-transform duration-300 ease-in-out dark:bg-surface-900 dark:border-surface-700",
					"lg:translate-x-0",
					sidebarOpen ? "translate-x-0" : "-translate-x-full"
				)}
			>
				<div className="flex h-full flex-col">
					{/* Logo */}
					<div className="flex h-16 items-center gap-3 border-b border-surface-200 px-6 dark:border-surface-800">
						<img
							src="/mock-images/logos/logo-icon.svg"
							alt="ClaimsIQ"
							className="h-8 w-8"
						/>
						<div>
							<span className="text-lg font-bold text-surface-900 dark:text-white">
								ClaimsIQ
							</span>
							<p className="text-xs text-surface-500">{portalName}</p>
						</div>
					</div>

					{/* Navigation */}
					<nav className="flex-1 overflow-y-auto p-4">
						<ul className="space-y-1">
							{navItems.map((item) => {
								// Exact match for home pages, or exact match for other pages
								const isExactMatch = location.pathname === item.href;
								// For sub-pages like Evolution, only highlight if exact match
								const isActive = isExactMatch;
								const Icon = item.icon;
								return (
									<li key={item.href}>
										<Link
											to={item.href}
											onClick={() => setSidebarOpen(false)}
											className={cn(
												"flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
												isActive
													? "bg-primary-500/10 text-primary-600 dark:text-primary-400"
													: "text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
											)}
										>
											<Icon
												className={cn(
													"h-5 w-5",
													isActive && "text-primary-500"
												)}
											/>
											{item.label}
										</Link>
									</li>
								);
							})}
						</ul>
					</nav>

					{/* Bottom section */}
					<div className="border-t border-surface-200 p-4 dark:border-surface-800 space-y-3">
						{/* Theme toggle for mobile */}
						<div className="flex items-center justify-between px-1 lg:hidden">
							<span className="text-sm font-medium text-surface-600 dark:text-surface-400">
								Theme
							</span>
							<Button
								variant="ghost"
								size="sm"
								onClick={toggleTheme}
								className="h-9 gap-2"
							>
								{theme === "light" ? (
									<>
										<Sun className="h-4 w-4" />
										<span className="text-sm">Light</span>
									</>
								) : (
									<>
										<Moon className="h-4 w-4" />
										<span className="text-sm">Dark</span>
									</>
								)}
							</Button>
						</div>

						{/* User info */}
						<div className="flex items-center gap-3">
							<Avatar className="h-10 w-10">
								<AvatarImage src={user.avatar} alt={user.name} />
								<AvatarFallback>
									{user.name
										.split(" ")
										.map((n) => n[0])
										.join("")}
								</AvatarFallback>
							</Avatar>
							<div className="flex-1 min-w-0">
								<p className="text-sm font-medium text-surface-900 dark:text-white truncate">
									{user.name}
								</p>
								<p className="text-xs text-surface-500 truncate">
									{user.email}
								</p>
							</div>
						</div>
					</div>
				</div>
			</aside>

			{/* Mobile sidebar overlay */}
			{sidebarOpen && (
				<div
					className="fixed inset-0 z-40 bg-black/50 lg:hidden"
					onClick={() => setSidebarOpen(false)}
				/>
			)}

			{/* Main content */}
			<div className="lg:pl-64">
				{/* Header */}
				<header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-surface-200 bg-white/95 px-4 backdrop-blur-xl dark:border-surface-700 dark:bg-surface-900/95 lg:px-6">
					<Button
						variant="ghost"
						size="icon"
						className="lg:hidden"
						onClick={() => setSidebarOpen(true)}
					>
						<Menu className="h-5 w-5" />
					</Button>

					{/* Search */}
					<div className="relative max-w-md flex-1">
						<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
						<Input
							type="search"
							placeholder="Search claims, shipments..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-9 bg-surface-50 border-surface-200 dark:bg-surface-800 dark:border-surface-700"
						/>
					</div>

					<div className="ml-auto flex items-center gap-2">
						{/* Locale Badge for Admin */}
						{user.role === "ADMIN" && (
							<div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-medium">
								<span className="h-2 w-2 rounded-full bg-primary-500" />
								Region: NY
							</div>
						)}

						{/* Theme toggle - hidden on mobile, shown in sidebar instead */}
						<Button
							variant="ghost"
							size="icon"
							onClick={toggleTheme}
							className="hidden lg:flex"
						>
							{theme === "light" ? (
								<Moon className="h-5 w-5" />
							) : (
								<Sun className="h-5 w-5" />
							)}
						</Button>

						{/* User menu */}
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button
									variant="ghost"
									className="relative h-9 w-9 rounded-full"
								>
									<Avatar className="h-9 w-9">
										<AvatarImage src={user.avatar} alt={user.name} />
										<AvatarFallback>
											{user.name
												.split(" ")
												.map((n) => n[0])
												.join("")}
										</AvatarFallback>
									</Avatar>
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end" className="w-56">
								<DropdownMenuLabel>
									<div className="flex flex-col gap-1">
										<p className="text-sm font-medium">{user.name}</p>
										<p className="text-xs text-surface-500">{user.email}</p>
									</div>
								</DropdownMenuLabel>
								<DropdownMenuSeparator />
								<DropdownMenuItem>
									<User className="mr-2 h-4 w-4" />
									Profile
								</DropdownMenuItem>
								<DropdownMenuItem>
									<Settings className="mr-2 h-4 w-4" />
									Settings
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem
									onClick={handleLogout}
									className="text-error-600"
								>
									<LogOut className="mr-2 h-4 w-4" />
									Log out
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</header>

				{/* Page content */}
				<main className="p-4 lg:p-6">
					<Outlet />
				</main>
			</div>
		</div>
	);
}
