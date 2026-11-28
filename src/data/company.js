// Company details and shared links. Edit here, the whole site updates.

export const company = {
  name: 'Naveed Sons Enterprises',
  fullName: 'Naveed Sons Enterprises',
  brand: 'PLASTAFIT',
  tagline: 'Pipe & fitting manufacturer and supplier',
  owners: [
    { name: 'Mohsin Shaoor', role: 'Owner & Chairman', image:'shaor.png' , number:'+923122930901'},
    { name: 'Ahsan Naveed', role: 'Owner & CEO', image:'Ahsan.png',number:'+923057175176' },
  ],
  phone: '(+021) 351-200-09',
  phoneHref: 'tel:92 21 351-200-09',
  whatsapp: '+923057175176',
  whatsappNumber: '+923057175176',
  whatsapp2: '+923122930901',
  whatsappNumber2: '923122930901',
  email: 'naveedsons2019@gmail.com',
  address: 'Plot no R-22, Sector 31-B, KDA Employees Society, Korangi, Karachi',
  hours: 'Available 24/7',
}

export const whatsappLink = (text) =>
  `https://wa.me/${company.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`


export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`
export const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
]

export const clients = ['Paragon Constructors', 'Abaseen Construction', 'Soorty Denim']
