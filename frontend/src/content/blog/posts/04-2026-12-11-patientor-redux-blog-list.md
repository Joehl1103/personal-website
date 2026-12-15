---
title: A journey up and down the stack
date: 12/11/2026
slug: 04-2026-12-11-patientor-redux-blog-list
x_link: 
substack_link: 
linkedin_link: 
---
I just got done revamping a couple projects from my time doing the Full Stack Open curriculum: [Patientor](https://fso-patientor-typescript.vercel.app/), a TypeScript medical data management application, and [a blog listing app](https://fso-blogs-redux.vercel.app/) using Redux for state-management. Both of these use React for the front-end and express on the back-end.

<div id="2026-12-11-patientor-redux-blog-list" class="post-image-column">
  <h3>Patientor</h3>
  <div class="post-image-row" style="width: 100%;">
    <dialog-component 
            class="post-image"
            style="flex: 1 1 0;
            min-width: 0"
            data-src="/assets/blog/patientor-light.png"
            data-dialogid="patientor-light"
        ></dialog-component>
    <dialog-component 
            class="post-image"
            style="flex: 1 1 0;
            min-width: 0"
            data-src="/assets/blog/patientor-dark.png"
            data-dialogid="patientor-dark"
        ></dialog-component>
  </div>
  <h3>Blog listing</h3>
  <div class="post-image-row" style="width: 100%;">
    <dialog-component 
            class="post-image"
            style="flex: 1 1 0;
            min-width: 0"
            data-src="/assets/blog/redux-blog-list-light.png"
            data-dialogid="redux-blog-list-light"
        ></dialog-component>
    <dialog-component 
            class="post-image"
            style="flex: 1 1 0;
            min-width: 0"
            data-src="/assets/blog/redux-blog-list-dark.png"
            data-dialogid="redux-blog-list-dark"
        ></dialog-component>
  </div>
</div>

### Objectives and expectations

I originally built both of these projects in 2025, as part of the Full Stack Open Course, [Parts 6, Advanced State Management](https://fullstackopen.com/en/part6)<footnote-ref data-id="1"></footnote-ref> and [9 - TypeScript](https://fullstackopen.com/en/part9). During the course, most of my effort was spent on getting the full stack working together. The UI was an after-thought. UI has not been a priority for me in my development journey. Since my background is in operations automation and integrations, I have focused mostly on back-end work, infrastructure, database and data manipulation. I did not expect to get as captivated by the process. I struggled initially with the CSS syntax butultimately discovered that I really enjoyed sculpting the UI. Even more  than simply working on the interface, however, I rediscovered how enjoyable it is to move throughout the stack. Tweaking the UI is one thing, but displaying the correct information from the back-end requires understanding the data contract as it moves through the stack, and managing that state on the front-end. It gave me a renewed appreciation for efficient state-management, as well as the rich layered quality of a full-stack application, where each module plays its own distinct (but not repetitive) role within the application orchestra.

### Technologies and learnings

For component libraries, I uses [Material UI](https://mui.com/material-ui/) for Patientor. I had already built it using a significant amount of MUI code, so I stuck with it, even though I found the aesthetic a bit clunky for my taste, but I did gain a great appreciation for its sophistication, and customization flexibility.

For the blog list, I had initially done the styling using [Tailwind](https://tailwindcss.com/). I intended to continue with it and build it out, but I quickly became very frustrated with how abstruse the Tailwind syntax is, and realized that I needed to make a choice, for the sake of time, of whether to spend the time learning the Tailwind [Domain-Specific Language (DSL)](https://en.wikipedia.org/wiki/Domain-specific_language), switch to vanilla CSS (VCSS), or use some other component library. I know Tailwind is supposed to simplify the design process, but ironically I actually think that it requires a greater mastery of vanilla CSS to do it well since the syntax is so much less explicit than with VCSS.

As a result of this thought-process, I decided to switch to a component library to speed up the development process. I ended up choosing [Radix UI Themes](https://www.radix-ui.com/themes/docs/overview/getting-started), because it provided very little in terms of customization, and instead focused on generic components with a single accent color, a secondary gray color, and an easy way to pass in light and dark modes. I was optimizing for speed of development. While I initially though this was too simple for my liking, I ended up finding that the limited set of choices actually helped me understand some core CSS principles that I was having trouble conceptualizing, namely `grid` and general layout. What is great about radix is that there are two primary layout components, [`Flex`](https://www.radix-ui.com/themes/docs/components/flex) and [`Grid`](https://www.radix-ui.com/themes/docs/components/grid). Both of these take only a limited number of props that correspond to those css properties' layout props. This boils the decision process down to a very simple set of options, where one is only focusing on basic styling of a single element, and the layout between those elements. I might suggest that anyone looking to understand basic CSS actually start with a library like this one, since it reduces the set of styling decisions down to just a few core ones.

Overall I would say that the biggest question that came out of spending so much time with these libraries is whether or not it is worth a developer's time to learn these higher level abstractions, as opposed to just spending more time with CSS primitives. Any framework is going to be a kind of DSL, which requires mastering a set of conventions that are specific only to that library and not generally applicable.

### Conclusion

I would not use Material UI again for a personal project. I personally find it a little too aesthetically opinionated and the aesthetic is not to my taste. I would definitely use Radix UI again, but likely not the Themes, unless I needed to build something very basic, very quickly. I would likely rely on the [primitives](https://www.radix-ui.com/primitives), though, and do the styling with vanilla CSS.

I love UI work. Given my background in art and design, I find a lot of joy in building a pleasing visual experience. Unlike painting or drawing, however, an application UI is interactive, and under the hood there is a entire system, a city, maybe even a nation-state, working hard to provide that UI with the data that it needs.

Development is wonderful. The more I learn the more I want to learn. That's how you know something is worthwhile.

If you are interested in taking a look at the source code (<github-link data-href="https://github.com/Joehl1103/fso-patientor-typescript">Patientor</github-link> and <github-link data-href="https://github.com/Joehl1103/fso-blogs-redux">Redux blog list</github-link>), I welcome any feedback!

PS: note about use of AI. While I am committed to not using agents to generate code that I don't understand in my personal projects, I did experiment in the redux project with finding the limits of where I am comfortable having agents do the work for me. Ie. where are the limits of my own understanding and desire for control, where I not only feel comfortable letting the agent write the code, but I actually want it to. It turns out, that, the more I write the code by hand ([I agree with @tsoding that this is not a good expression](https://youtu.be/ovNL3A5rVhA?si=dK-2SAhFomysVi5V)), the more comfortable I feel using agents to work on discrete parts of my code. This, because it would not be worth my time to do, since I already know it, and perhaps don't much care about learning (read:  understanding) it, usually because it is not worth learning, or I already know it, so I can "see" it logical unfolding and don't need to work through it myself.

<footnotes-component>
  <footnote-component data-id="1">
    Note that this module now uses Zustand for state-management as opposed to Redux.
  </footnote-component>
</footnotes-component>
