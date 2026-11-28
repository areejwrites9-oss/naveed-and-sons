import PageHero from '../components/sections/PageHero.jsx'
import Button from '../components/ui/Button.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <>
      <PageHero title="Page not found" text="The page you are looking for does not exist." />
      <section className="section">
        <div className="container"><Button to="/" icon="arrow">Back to home</Button></div>
      </section>
    </>
  )
}
