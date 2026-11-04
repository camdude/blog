import Section from "../layouts/Section";
import { getPaginatedBlogs, getAllTags } from "../lib/api";
import AlertMessage from "../components/AlertMessage";
import Mailchimp from "../components/Mailchimp";
import Layout from "../layouts/Layout";

export default function Subscribe({ blogs, preview, tags }) {
  return (
    <Layout
      meta={{
        title: "Subscribe",
        type: "website",
        url: "/subscribe",
        desc: "To subscribe to my email updates, please fill out this form.",
      }}
    >
      {preview && <AlertMessage />}
      <Section color="secondary">
        <h2 className="heading-secondary">Subscribe to Prayer Newsletter</h2>
        <p className="paragraph">
          Thank you, I really appreciate your support. To subscribe to my email
          updates, please fill out the form below.
        </p>
        <Mailchimp />
      </Section>
    </Layout>
  );
}

export async function getStaticProps({ preview = false }) {
  const blogs = await getPaginatedBlogs({ offset: 0, date: "desc", tag: "" });
  const tags = await getAllTags();
  return {
    props: {
      page: "subscribe",
      blogs,
      preview,
      tags,
    },
  };
}
