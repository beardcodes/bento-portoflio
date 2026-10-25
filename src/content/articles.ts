// ---- edit me: one entry per article --------------------------------------
// body is light markdown: ## heading, > quote, **bold**, blank-line paragraphs
export type Article = {
  slug: string
  title: string
  description: string
  tag: string
  date: string
  body: string
}

export const ARTICLES: Article[] = [
  {
    slug: "building-kitaphone-browser-international-calling",
    title:
      "Building KitaPhone: Why I Wanted International Calling to Work From a Browser",
    description:
      "Why I built KitaPhone, a browser-based international calling platform designed to make calling abroad simpler without installing another app or managing another SIM.",
    tag: "Building",
    date: "2026-08-31",
    body: `There are plenty of apps for communication.

That was actually part of the problem.

When I started thinking about what eventually became KitaPhone, I kept coming back to a simple question:

**Why should making an international phone call require installing another app?**

For many people, calling abroad is still unnecessarily complicated. You might need a local SIM, an international roaming package, a VoIP application, an account with a large telecom company, or some combination of all of them.

I wanted to see whether the experience could be simpler.

Open a browser. Enter a number. Make a call.

That idea became **KitaPhone**.

## Starting With the User Experience

When building a product, it is easy to begin with technology.

Which framework should I use?

Which database?

Which provider?

Which API?

Those questions matter, but they are rarely what the customer cares about.

The customer wants the outcome.

In KitaPhone's case, the outcome is straightforward:

> I need to call someone in another country.

Everything between that thought and the actual phone call is friction.

So I started thinking about how much of that friction could be removed.

No separate desktop software.

No requirement to change SIM cards.

No traditional calling card.

No complicated subscription just because you occasionally need to make an international call.

The browser became the obvious interface.

## Building Around Existing Infrastructure

One of the biggest lessons I have learned building small software products is that you do not need to build every layer yourself.

Modern products can combine existing infrastructure for payments, communications, authentication, hosting and analytics while focusing development effort on the part customers actually interact with.

That is especially important when you are building independently.

Your advantage is not having a team of 100 engineers.

Your advantage is speed.

You can build something, put it in front of people, watch how they use it and change direction quickly.

That has been my approach with KitaPhone.

## Launching Before Everything Is Perfect

There is always another feature you could add before launching.

Messaging.

More countries.

More payment methods.

A better dashboard.

More onboarding.

More analytics.

Eventually, however, additional development becomes a way of avoiding the most important question:

**Will anybody actually use this?**

So instead of waiting until every possible feature was complete, I started putting KitaPhone in front of real users.

Reddit.

LinkedIn.

Direct conversations.

Founder communities.

People travelling internationally.

Expats.

Digital nomads.

People who still need to call traditional mobile and landline numbers.

Those conversations have been more valuable than another month spent polishing features nobody requested.

## Distribution Is Part of Building

Developers often think that shipping the software is the finish line.

I have increasingly realised it is closer to the halfway point.

A product that nobody knows exists has the same number of users as a product that was never launched.

Zero.

So I now consider distribution part of product development.

That means writing about what I am building, responding to users, experimenting with landing pages, publishing useful articles and talking directly to people who might have the problem I am solving.

It can feel uncomfortable compared with writing code.

But it is necessary.

## What I Am Learning

KitaPhone is still evolving, and that is exactly what makes the project interesting.

Building it has reinforced a few principles I want to carry into future products:

Build around a real action someone wants to complete.

Reduce steps instead of adding features.

Launch earlier.

Talk to users constantly.

Treat marketing as part of product development.

And above all, keep the product simple enough that someone understands it within a few seconds.

For KitaPhone, the idea remains the same as when I started:

**If you need to call someone abroad, your browser should be enough.**

I will continue documenting what works, what fails and what I learn while building it.`,
  },
  {
    slug: "lessons-building-small-saas-products",
    title: "From Idea to SaaS: What Building Small Products Has Taught Me",
    description:
      "Lessons from building independent SaaS products, from validating ideas and shipping quickly to finding users and improving products based on real feedback.",
    tag: "Indie hacking",
    date: "2026-09-07",
    body: `One of the biggest changes in how I approach software is that I no longer want to spend months building something before discovering whether anybody needs it.

I would rather build something small, release it and learn.

That sounds obvious.

It is surprisingly difficult to practise.

Developers naturally enjoy building. Adding another feature feels productive. Reworking a dashboard feels productive. Changing the architecture feels productive.

But none of those things necessarily answer the question that matters:

**Does this solve a problem someone cares enough about to use?**

Building products such as BankConvert and KitaPhone has changed how I think about that question.

## Start With an Annoying Problem

Some of the best product ideas are not revolutionary.

They are annoying.

Converting a bank statement into a usable spreadsheet is annoying.

Making an international phone call can be annoying.

Those problems already have solutions.

That does not mean there is no opportunity.

Sometimes the opportunity is simply making the workflow faster, easier or more understandable.

You do not always need to invent a new category.

You can improve an existing experience.

## Build the Smallest Useful Version

There is a big difference between a minimum viable product and an unfinished product.

A useful MVP should complete the main job.

Everything else can come later.

If the product converts documents, make the conversion excellent.

If the product makes calls, make the calling experience excellent.

You can add dashboards, advanced analytics, integrations and countless settings later.

This constraint is especially important for independent developers because time is your most limited resource.

Every secondary feature delays feedback on the primary feature.

## Your First Users Change the Product

Before launching, you make assumptions.

After launching, users start correcting them.

They may misunderstand wording you thought was obvious.

They may ask for something you considered unimportant.

They may completely ignore the feature you spent the most time building.

That is useful information.

I increasingly prefer launching something at 80% of my imagined version and allowing actual usage to determine the remaining 20%.

The alternative is designing for an imaginary customer.

## Marketing Cannot Wait Until Launch Day

One mistake I made early in my journey was mentally separating development and marketing.

First build.

Then market.

I do not think that way anymore.

Marketing begins while the product is being built.

You can discuss the problem.

Share development progress.

Write educational content.

Ask potential users how they currently solve it.

Join relevant communities.

Study competitor reviews.

Look at the questions people repeatedly search for.

By launch day, you should already have some idea where your first users might come from.

## Small Products Are Excellent Teachers

A small SaaS product forces you to learn things a normal development project does not.

Pricing.

Customer support.

Payments.

Analytics.

SEO.

Copywriting.

Product positioning.

Infrastructure.

Email deliverability.

User onboarding.

Conversion optimisation.

Suddenly you are not only writing software.

You are operating a tiny business.

That is one reason I enjoy building independent products.

Every project exposes another part of the system.

## Shipping Creates Momentum

There is something powerful about having a real URL you can send somebody.

Not a Figma design.

Not a GitHub repository.

Not an idea written in Notes.

A working product.

Once something exists publicly, the questions become much more concrete.

Why are people leaving this page?

Why did nobody click this button?

Why did this user convert?

Why are people searching for this feature?

Those questions lead to better decisions than endlessly asking:

"What should I build?"

## My Current Approach

Today, my product-building process is increasingly simple:

Find an irritating problem.

Understand how people currently solve it.

Build the smallest version that completes the job.

Launch.

Get people to use it.

Measure what happens.

Talk to users.

Improve it.

Repeat.

There is no guarantee that a product will work.

That uncertainty is part of building.

But I would rather discover that through real users than through another six months of development.

The goal is no longer to build the perfect first version.

The goal is to create something useful enough to earn the next iteration.`,
  },
  {
    slug: "why-i-self-host-homelab",
    title:
      "Why I Self-Host: What Running My Own Homelab Has Taught Me About Software",
    description:
      "What running a self-hosted homelab with Proxmox, Unraid, Docker, Kubernetes and Home Assistant has taught me about infrastructure, reliability and software.",
    tag: "Homelab",
    date: "2026-09-14",
    body: `There is a strange moment in every homelab journey where a simple project becomes something much larger.

Maybe you start with Plex.

Then you need storage.

Then backups.

Then Docker.

Then monitoring.

Then a reverse proxy.

Then authentication.

Eventually you look at your network and realise you are operating something that resembles a tiny data centre.

That is roughly how my self-hosting journey evolved.

Today my homelab includes technologies such as **Proxmox, Unraid, Docker, Kubernetes/k3s, Home Assistant, Traefik and various monitoring and security services**.

I originally approached self-hosting as a technical hobby.

It has become one of the most useful ways I learn.

## You Learn Infrastructure Differently When It Is Yours

Cloud platforms remove enormous amounts of complexity.

That is useful.

But abstraction can hide how systems actually work.

When you operate your own infrastructure, suddenly DNS matters.

Networking matters.

Certificates matter.

Storage matters.

Backups really matter.

You quickly discover that a container being "up" does not necessarily mean the application is working.

Running services yourself forces you to understand what happens between a user entering a domain name and the application appearing on their screen.

## Docker Makes Experimentation Cheap

Containers transformed how I experiment with software.

If I discover an interesting open-source project, I can often deploy it quickly, test it and decide whether it belongs in my environment.

That encourages experimentation.

Over time, I have tested or operated tools for:

Media management.

Document management.

Monitoring.

Home automation.

Dashboards.

Authentication.

Source control.

Analytics.

Recipe management.

RSS.

Security monitoring.

Network discovery.

Each deployment teaches something slightly different.

## Kubernetes Changes How You Think

Running k3s at home is not necessarily the easiest solution to a problem.

That is partly the point.

The goal of a homelab does not always have to be maximum simplicity.

Sometimes the goal is learning.

Kubernetes forces you to think differently about services, deployments, persistent storage, ingress, secrets and resilience.

Breaking something in a homelab is considerably less stressful than learning the same lesson for the first time in a production environment.

## Monitoring Changes Everything

One of the most important lessons from self-hosting is that observability is not optional.

When something fails, the difference between guessing and diagnosing is visibility.

Logs.

Metrics.

Health checks.

Network monitoring.

Service uptime.

Resource utilisation.

You begin asking better questions.

Is the application down?

Is DNS failing?

Is the proxy failing?

Is the container healthy?

Is the host reachable?

Is storage full?

Is the database responding?

That troubleshooting mindset transfers directly into software development.

## Self-Hosting Also Teaches Restraint

Homelabs have one dangerous feature:

There is always another application you can install.

At some point you realise that every new service creates another thing to maintain.

Another database.

Another backup.

Another upgrade path.

Another security surface.

Another container that can break at 2 AM.

I now find the decision **not** to host something almost as important as knowing how to deploy it.

Good infrastructure is not the infrastructure with the most services.

It is the infrastructure you understand and can maintain.

## Why I Keep Doing It

Self-hosting gives me something difficult to reproduce through tutorials.

Ownership.

When the system works, I know why.

When it breaks, I have to find out why.

That loop between deployment, failure, debugging and improvement is incredibly valuable.

It has also made me a better product developer.

When I deploy my own SaaS products, concepts like DNS, caching, reverse proxies, application logs, databases, uptime and security are no longer abstract topics.

They are things I work with regularly.

My homelab will probably never be "finished."

That is fine.

The point is not reaching a final architecture.

The point is continuing to learn by operating real systems.`,
  },
  {
    slug: "building-software-while-working-full-time",
    title:
      "Building Software While Working Full-Time: The System That Works for Me",
    description:
      "Practical lessons on building SaaS products and technical projects while maintaining a full-time career, without waiting for perfect conditions.",
    tag: "Process",
    date: "2026-09-21",
    body: `One of the most common reasons people delay building something is perfectly reasonable:

"I don't have enough time."

For anyone working full-time, time is genuinely limited.

You are not deciding between building a product and doing nothing.

You are balancing work, family, responsibilities and everything else happening in normal life.

I build software alongside a full-time career, and that has forced me to change how I approach projects.

The biggest lesson has been simple:

**Consistency matters much more than having large blocks of free time.**

## Stop Waiting for the Perfect Weekend

It is easy to imagine the perfect development session.

Nothing scheduled.

Six uninterrupted hours.

Coffee ready.

No messages.

No distractions.

Those days rarely arrive.

I have found it more productive to accept smaller windows.

Thirty minutes can fix a bug.

An hour can build a landing page section.

Twenty minutes can write a product update.

A lunch break can be enough to answer user feedback.

The individual sessions may feel small.

The accumulated work is not.

## Keep the Next Task Obvious

The biggest waste of limited development time is spending the first 30 minutes deciding what to do.

I try to leave projects with a clear next action.

Not:

"Work on onboarding."

Instead:

"Add the country selector to the signup screen."

Not:

"Improve SEO."

Instead:

"Write the article targeting browser-based international calling."

Specific tasks reduce the amount of mental context required to restart a project.

This matters enormously when you might only have an hour.

## Separate Building From Thinking

Some tasks require a laptop.

Many do not.

Product ideas can be captured on a phone.

Article outlines can be drafted anywhere.

User feedback can be reviewed between other responsibilities.

Marketing ideas can be recorded as they occur.

Then when I have actual development time, I can use it for the work that genuinely requires a development environment.

This separation has made my limited technical time more productive.

## Do Not Build Everything

Working with limited time forces prioritisation.

That can actually be an advantage.

When you cannot implement ten features, you have to identify the one that matters most.

I regularly ask:

Will this help someone understand the product?

Will this help someone start using it?

Will this fix something blocking existing users?

Will this help me learn whether the product has demand?

If the answer is no, the feature can probably wait.

## Use Tools to Reduce Repetitive Work

Modern development has made independent product building dramatically more accessible.

Managed databases.

Vercel.

Cloud infrastructure.

Payment providers.

Communication APIs.

Open-source components.

AI-assisted development.

None of these eliminates the need to understand what you are building.

But they can eliminate enormous amounts of repetitive work.

For a solo developer, leverage matters.

Every hour you avoid spending reinventing infrastructure can be used improving the actual product.

## Your Career Can Help Your Product Building

I do not see my professional career and software projects as completely separate worlds.

Managing people, handling customer expectations, communicating clearly, solving operational problems and prioritising work are all directly applicable to running a product.

Software businesses are still businesses.

Eventually there is a person on the other side of the screen.

Understanding people is just as valuable as understanding code.

Likewise, building software has influenced how I approach my professional work.

Automation, data, systems thinking and experimentation are useful far beyond development.

The skills move in both directions.

## Publish Before You Feel Ready

There is another challenge when building alongside a career:

You can work privately forever.

There is always something to improve before showing people.

I am trying to do the opposite.

Publish the site.

Share the project.

Write the article.

Ask for feedback.

Launch the feature.

Real feedback creates momentum.

Private perfectionism does not.

## The Long Game

I do not think building alongside a full-time job requires extraordinary discipline.

It requires a system that survives ordinary life.

Some weeks will be productive.

Some will not.

What matters is returning to the project.

One feature.

One article.

One bug fix.

One user conversation.

One improvement at a time.

That may look slow from day to day.

But give that process a year and you can build far more than you expect.

You do not necessarily need more time.

You need to keep using the time you already have.`,
  },
]
