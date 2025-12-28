import { Instagram, Linkedin, Twitter, Youtube } from "lucide-react"
import React from "react"

const Footer: React.FC = () => {
	const footerLinks = [
		{
			title: "Product",
			links: [
				"Checking Accounts",
				"Savings Accounts",
				"Business Credit",
				"Integrations",
				"Pricing",
			],
		},
		{
			title: "Resources",
			links: [
				"Help Center",
				"Community",
				"Relay Blog",
				"Customer Stories",
				"Partners",
			],
		},
		{
			title: "Company",
			links: ["About Us", "Careers", "Security", "Press", "Legal"],
		},
	]

	return (
		<footer className='pt-32 pb-16 bg-[#0E2F1F] text-white'>
			<div className='max-w-7xl mx-auto px-6'>
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24'>
					<div className='lg:col-span-2 space-y-8'>
						<div className='text-3xl font-black tracking-tighter uppercase flex items-center gap-2'>
							<div className='w-8 h-8 bg-[#C1D72E] rounded-lg flex items-center justify-center'>
								<div className='w-4 h-4 bg-[#0E2F1F] rounded-sm'></div>
							</div>
							Relay
						</div>
						<p className='text-white/50 text-base leading-relaxed max-w-sm'>
							Banking for small business owners who are on the money. Secure,
							fast, and built for growth.
						</p>
						<div className='flex gap-4'>
							{[Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
								<a
									key={i}
									href='#'
									className='w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-[#C1D72E] hover:bg-white/10 transition-all'
								>
									<Icon size={18} />
								</a>
							))}
						</div>
					</div>

					{footerLinks.map((col, i) => (
						<div key={i}>
							<h4 className='text-[#C1D72E] font-black text-xs uppercase tracking-[0.2em] mb-8'>
								{col.title}
							</h4>
							<ul className='space-y-4'>
								{col.links.map((link, j) => (
									<li key={j}>
										<a
											href='#'
											className='text-white/40 hover:text-white text-sm transition-colors'
										>
											{link}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className='pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8'>
					<div className='text-white/30 text-[10px] font-black uppercase tracking-[0.3em]'>
						© 2024 Relay Financial. All rights reserved.
					</div>
					<div className='flex flex-wrap justify-center gap-8'>
						<a
							href='#'
							className='text-white/30 hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-colors'
						>
							Privacy
						</a>
						<a
							href='#'
							className='text-white/30 hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-colors'
						>
							Terms
						</a>
						<a
							href='#'
							className='text-white/30 hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-colors'
						>
							Cookies
						</a>
					</div>
				</div>

				<div className='mt-16 text-[9px] text-white/20 leading-relaxed text-center md:text-left'>
					Relay is a financial technology company, not a bank. Banking services
					provided by Evolve Bank & Trust and Thread Bank; Members FDIC. The
					Relay Visa® Debit Card is issued by Evolve Bank & Trust pursuant to a
					license from Visa U.S.A. Inc.
				</div>

				<div className='mt-8 text-[9px] text-white/30 text-center md:text-left'>
					Designed and developed by Abdulatif
				</div>
			</div>
		</footer>
	)
}

export default Footer
