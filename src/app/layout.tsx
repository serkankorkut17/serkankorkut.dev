import type { Metadata } from "next";
import "./globals.css";

import ScrollToTopButton from "@/components/Mouse/Scroll";

import { Geist, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { SITE_URL, SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import CommandPalette from "@/components/command/CommandPalette";

const geist = Geist({
	subsets: ["latin", "latin-ext"],
	variable: "--font-geist",
});

const jetbrains = JetBrains_Mono({
	subsets: ["latin", "latin-ext"],
	variable: "--font-jetbrains",
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: `${SITE_NAME} — ${SITE_TAGLINE}`,
		template: `%s · ${SITE_NAME}`,
	},
	description: SITE_DESCRIPTION,
	openGraph: {
		type: "website",
		siteName: SITE_NAME,
		url: SITE_URL,
		title: `${SITE_NAME} — ${SITE_TAGLINE}`,
		description: SITE_DESCRIPTION,
	},
	twitter: {
		card: "summary_large_image",
		title: `${SITE_NAME} — ${SITE_TAGLINE}`,
		description: SITE_DESCRIPTION,
	},
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const locale = await getLocale();
	const messages = await getMessages();

	return (
		<html
			lang={locale}
			className={cn(geist.variable, jetbrains.variable)}
			suppressHydrationWarning
		>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
					}}
				/>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link
					rel="icon"
					type="image/png"
					href="/favicon-96x96.png"
					sizes="96x96"
				/>
				<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
				<link rel="shortcut icon" href="/favicon.ico" />
				<link
					rel="apple-touch-icon"
					sizes="180x180"
					href="/apple-touch-icon.png"
				/>
				<link rel="manifest" href="/site.webmanifest" />
			</head>
			<body className="bg-term-bg font-sans text-term-fg antialiased">
				<JsonLd />
				<NextIntlClientProvider locale={locale} messages={messages}>
					<Navigation />
					<CommandPalette />
					<ScrollToTopButton />
					{children}
					<Footer />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
