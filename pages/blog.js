import { useEffect, useState } from "react";

import Button from "../components/Button";
import PostList from "../components/PostList";
import Section from "../layouts/Section";
import { getPaginatedBlogs, getAllTags } from "../lib/api";
import { useGetBlogsPages } from "../actions/pagination";
import AlertMessage from "../components/AlertMessage";
import Mailchimp from "../components/Mailchimp";
import Layout from "../layouts/Layout";

import CardImage from "../components/CardImage";
import Card from "../components/Card";
import { useRouter } from "next/router";
import PreviewBanner from "../components/PreviewBanner";
import LockedPostModal from "../components/LockedPostModal";
import { hasSubscriberFlag } from "../utils/subscriber";

const BlogList = ({ blogs, filter, hasAccess, onLockedClick }) => {
  return blogs.map((post) => {
    const isLocked = post.isProtected && !hasAccess;
    const props = {
      coverImage: post.coverImage,
      title: post.title,
      author: post.author.name,
      date: post.date,
      lock: post.isProtected ? (isLocked ? "locked" : "unlocked") : null,
      link: {
        href: `/blog/${post.slug}`,
        onClick: (e) => {
          // Let ctrl/cmd-click open a tab; the server sends that tab to the pop-up
          if (!isLocked || e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          onLockedClick(post.slug);
        },
      },
    };

    return filter.view.list ? (
      <CardImage key={post.slug} {...props}>
        {post.description}
      </CardImage>
    ) : (
      <Card key={post.slug} {...props}>
        {post.description}
      </Card>
    );
  });
};

export default function Blog({ blogs: initialBlogs, preview, tags }) {
  const router = useRouter();
  const { err, locked, ...otherQuery } = router.query;

  // Read after mount: the page is static, so the server can't know who's subscribed
  const [hasAccess, setHasAccess] = useState(false);
  useEffect(() => setHasAccess(hasSubscriberFlag()), []);

  // A card click, or ?locked=<slug> when the server bounced a direct visit
  const [clickedSlug, setClickedSlug] = useState(null);
  const lockedSlug = clickedSlug || locked;

  const closeLockedPost = () => {
    setClickedSlug(null);
    if (locked) {
      router.replace({ pathname: "/blog", query: otherQuery }, undefined, {
        shallow: true,
      });
    }
  };

  const [formOpen, setFormOpen] = useState(false);
  const [filter, setFilter] = useState({
    view: { list: 1 },
    date: { asc: 0 },
    tag: { selected: "" },
  });

  const { blogs, isLoadingMore, isReachingEnd, loadMore } = useGetBlogsPages({
    initialBlogs,
    filter,
  });

  return (
    <Layout
      meta={{
        title: "Blog",
        type: "website",
        image: "/og/og-blog.png",
        url: "/blog",
        desc: "Sermons I've preached, prayer updates from theological college and ministry, resources from ministry training, and the occasional side project.",
      }}
    >
      {err == 401 && (
        <AlertMessage>
          <h2 className="heading-tertiary u-center-text">
            That link didn't work
          </h2>
          <p className="paragraph u-center-text">
            Use the link in the most recent email you received from me.
          </p>
        </AlertMessage>
      )}
      {preview && <PreviewBanner />}

      <Section color="secondary">
        <h2 className="heading-secondary">Blog</h2>

        <p className="paragraph">
          This is where I share what I've been learning and doing in ministry.
          You'll find sermons I've preached, prayer updates from theological
          college and the ministry years before it, ministry training
          resources, projects I'm working on and anything else I feel like
          posting.
        </p>

        <p className="paragraph">
          If you'd like to become a prayer partner, click the subscribe button
          below. You'll get my updates by email, particularly about what I'm
          doing at college, and access to the prayer updates here on the blog.
        </p>

        <div className="u-center-text">
          <Button onClick={() => setFormOpen(!formOpen)}>SUBSCRIBE</Button>
        </div>

        {formOpen && <Mailchimp title="Cameron Clifford's Prayer Updates" />}
      </Section>

      <Section color="grey">
        <PostList
          onChange={(option, value) =>
            setFilter({ ...filter, [option]: value })
          }
          filter={filter}
          tagList={tags}
        >
          <BlogList
            blogs={blogs}
            filter={filter}
            hasAccess={hasAccess}
            onLockedClick={setClickedSlug}
          />
        </PostList>

        <Button onClick={loadMore} disabled={isReachingEnd || isLoadingMore}>
          {isLoadingMore
            ? "..."
            : isReachingEnd
              ? "No More Blogs"
              : "More Blogs"}
        </Button>
      </Section>

      <LockedPostModal
        open={Boolean(lockedSlug)}
        post={blogs.find((post) => post.slug === lockedSlug)}
        onClose={closeLockedPost}
      />
    </Layout>
  );
}

export async function getStaticProps({ preview = false }) {
  const blogs = await getPaginatedBlogs({
    offset: 0,
    date: "desc",
    tag: "",
  });

  const tags = await getAllTags();

  return {
    props: {
      page: "blog",
      blogs,
      preview,
      tags,
    },
    revalidate: 1,
  };
}
