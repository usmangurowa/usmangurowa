import React, { type ReactNode } from "react";
import type { ResumeBulletRef, ResumeVariant } from "../../data/resumes";
import { career } from "../../data/career";
import { type Career, bulletText, dateRange, featuredJobs, selectedProjects } from "../../lib/pdf/data";
import { pdfTheme as theme } from "../../lib/pdf/theme";
import { Heading } from "./pdfcn/heading";
import { Text } from "./pdfcn/text";
import { View, flatten } from "./pdfcn/primitives";

function Link({ href, children }: { href?: string; children: ReactNode }) {
  return <Text noMargin href={href} style={{ color: theme.colors.ink }}>{children}</Text>;
}

function Emphasis({ children }: { children: ReactNode }) {
  return <Text noMargin weight="semibold">{children}</Text>;
}

function Section({ title, children }: { title: string; children: ReactNode[] }) {
  const [first, ...rest] = children;
  return (
    <View>
      <View wrap={false}><Heading>{title}</Heading>{first}</View>
      {rest}
    </View>
  );
}

function Job({ job, bullets }: { job: Career["work"][number]; bullets: ResumeBulletRef[] }) {
  return (
    <View wrap={false} style={{ marginBottom: theme.entryGap }}>
      <Text noMargin>
        <Emphasis>{job.role}</Emphasis>{" — "}<Link href={job.href}>{job.company}</Link>
        <Text noMargin style={{ color: theme.colors.muted }}>{" | "}{dateRange(job.start, job.end)}</Text>
      </Text>
      {bullets.map((ref, idx) => (
        <Text key={typeof ref === "string" ? ref : `inline-${idx}`} noMargin style={{ marginLeft: 9, marginTop: 1, textIndent: -7, paddingLeft: 7 }}>
          {"– "}{bulletText(job, ref)}
        </Text>
      ))}
    </View>
  );
}

function Project({ project }: { project: Career["projects"][number] }) {
  return (
    <View wrap={false} style={{ marginBottom: theme.paragraphGap + 1 }}>
      <Text noMargin>
        <Emphasis>{project.name}</Emphasis>
        <Text noMargin style={{ color: theme.colors.muted }}>{" | "}{project.when}</Text>
        {project.links.map((link) => (
          <React.Fragment key={link.href}>{" | "}<Link href={link.href}>{link.label}</Link></React.Fragment>
        ))}
        {" — "}{project.blurb}{" "}
        <Text noMargin style={{ color: theme.colors.muted }}>
          <Emphasis>Stack: </Emphasis>{project.stack.join(", ")}
        </Text>
      </Text>
    </View>
  );
}

export function ResumeDocument({ variant, data = career }: { variant: ResumeVariant; data?: Career }) {
  const jobs = featuredJobs(data, variant);
  return (
    <main lang="en" style={flatten({
      fontFamily: theme.fonts.body, fontSize: theme.bodySize,
      lineHeight: theme.lineHeight, color: theme.colors.ink,
      display: "flex", flexDirection: "column",
    })}>
      <View wrap={false}>
        <Heading level={1}>{data.name}</Heading>
        <Text weight="semibold" style={{ fontSize: 10, marginTop: 1, marginBottom: 3, color: theme.colors.muted }}>
          {variant.title}
        </Text>
        <Text noMargin>
          <Link href={`mailto:${data.email}`}>{data.email}</Link>{" | "}
          <Link href={`tel:${data.phone.replaceAll(" ", "")}`}>{data.phone}</Link>{" | "}
          {data.location}{" | "}
          <Link href={data.url}>{data.url.replace(/^https?:\/\//, "")}</Link>{" | "}
          <Link href={data.socials.github}>GitHub</Link>{" | "}
          <Link href={data.socials.linkedin}>LinkedIn</Link>
        </Text>
      </View>

      <Section title="Summary">
        {[<Text key="summary" noMargin>{variant.summary}</Text>]}
      </Section>

      <Section title="Technical Skills">
        {variant.skills.map((group) => (
          <Text key={group.label} noMargin style={{ marginBottom: 1 }}>
            <Emphasis>{group.label}: </Emphasis>{group.items.join(", ")}
          </Text>
        ))}
      </Section>

      <Section title="Experience">
        {[
          ...jobs.map((job) => <Job key={job.id} job={job} bullets={variant.bullets[job.id] ?? []} />),
          ...(variant.earlierExperience
            ? [
                <Text key="earlier" noMargin style={{ color: theme.colors.muted, marginTop: 1 }}>
                  <Emphasis>Earlier experience: </Emphasis>{variant.earlierExperience}
                </Text>,
              ]
            : []),
        ]}
      </Section>

      <Section title="Selected Projects">
        {selectedProjects(data, variant).map((project) => <Project key={project.id} project={project} />)}
      </Section>

      <Section title="Education & Recognition">
        {[
          ...data.education.map((item) => (
            <Text key={item.name} noMargin style={{ marginBottom: 1.5 }}>
              <Emphasis>{item.name}</Emphasis>{" — "}
              <Link href={item.href}>{item.detail}</Link>
              <Text noMargin style={{ color: theme.colors.muted }}>{" | "}{dateRange(item.start, item.end)}</Text>
            </Text>
          )),
          <Text key="award" noMargin style={{ marginTop: 1 }}>
            <Emphasis>Recognition: </Emphasis>{data.award}
          </Text>,
        ]}
      </Section>
    </main>
  );
}
