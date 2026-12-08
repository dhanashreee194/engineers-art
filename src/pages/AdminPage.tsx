import { Heading } from '@/components/ui/Heading'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'

export function AdminPage() {
  return (
    <Section>
      <Heading level={1} eyebrow="Admin">
        Product and project management
      </Heading>
      <Text className="mt-4 max-w-2xl">
        The content brief asks for an admin panel to add products, projects,
        images and testimonials without a developer. That CMS is not built yet.
        Until it is, content is updated in the site files and this route is
        reserved so `/admin` does not fall back to the home page.
      </Text>
    </Section>
  )
}
