import { setup } from "@twind/core";
import presetTailwind from "@twind/preset-tailwind";
import presetAutoprefix from "@twind/preset-autoprefix";

setup({
  presets: [presetAutoprefix(), presetTailwind()],
});
