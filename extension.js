import kbdPlugin from "markdown-it-kbd";

export const activate = () => ({
  extendMarkdownIt: (md) => md.use(kbdPlugin),
});
