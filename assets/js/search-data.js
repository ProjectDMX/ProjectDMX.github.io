// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-dmxlab",
    title: "DMXLab",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-people",
          title: "People",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "news-dmi-v1-0-0-released",
          title: 'DMI v1.0.0 released.',
          description: "",
          section: "News",},{id: "news-our-dmi-paper-is-now-available-on-arxiv",
          title: 'Our DMI paper is now available on arXiv.',
          description: "",
          section: "News",},{id: "news-dmxlab-website-launched",
          title: 'DMXLab website launched.',
          description: "",
          section: "News",},{id: "news-new-blog-series-dmi-for-vllm-internal-state-research-including-capability-and-performance-comparisons-with-vllm-hidden-state-extraction",
          title: 'New blog series: DMI for vLLM internal-state research, including capability and performance comparisons...',
          description: "",
          section: "News",},{id: "news-dmi-v1-1-0-released",
          title: 'DMI v1.1.0 released.',
          description: "",
          section: "News",},{id: "news-our-miso-paper-on-monitoring-llm-output-quality-during-inference-is-now-on-arxiv",
          title: 'Our MISO paper on monitoring LLM output quality during inference is now on...',
          description: "",
          section: "News",},{id: "news-our-bigrabbit-paper-shows-how-to-balance-request-concurrency-and-expert-caching-for-efficient-local-moe-inference-code",
          title: 'Our BigRabbit paper shows how to balance request concurrency and expert caching for...',
          description: "",
          section: "News",},{id: "news-we-ve-shared-safeserve-a-runtime-that-uses-model-internals-to-protect-llm-agents-from-indirect-prompt-injection",
          title: 'We’ve shared SafeServe, a runtime that uses model internals to protect LLM agents...',
          description: "",
          section: "News",},{id: "news-bigrabbit-v0-0-1-brings-dmi-miso-and-safeserve-together-for-real-time-monitoring-and-control-of-local-inference",
          title: 'BigRabbit v0.0.1 brings DMI, MISO, and SafeServe together for real-time monitoring and control...',
          description: "",
          section: "News",},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
