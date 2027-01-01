import { Link } from "react-router-dom";
import { ThemeProvider } from "../../components/theme/ThemeProvider";
import { Navbar } from "../../components/layout/Navbar/Navbar";
import { UI_KIT_CATEGORIES } from "./UiKitSubNav";

const descriptions: Record<string, string> = {
  buttons: "Button, ButtonGroup, CloseButton, ToggleButton, ToggleButtonGroup.",
  forms: "Every text/number/checkbox/radio input, plus Label, Form and validation helpers.",
  "date-time": "Calendar, RangeCalendar, DateField, TimeField, DatePicker, DateRangePicker.",
  navigation: "Accordion, Disclosure, Breadcrumbs, Link, Pagination, Tabs.",
  overlays: "Modal, AlertDialog, Drawer, Sheet, Popover, Tooltip, Toast.",
  collections: "ListBox, Dropdown, TagGroup.",
  controls: "Switch, Slider.",
  feedback: "Alert, ProgressBar, ProgressCircle, Meter, Spinner, Skeleton.",
  layout: "Card, Separator, Surface, Toolbar.",
  media: "Avatar, AvatarGroup.",
  pickers: "Select, ComboBox, Autocomplete.",
  typography: "Kbd, Typography.",
  "data-display": "Badge, Chip, Table.",
  colors: "ColorSwatch, ColorSwatchPicker, ColorField, ColorSlider, ColorArea, ColorPicker.",
  utilities: "ScrollShadow.",
};

/** Index of every HeroUI free-tier category absorbed into the kit — app/form UI, separate from the marketing /library. */
export function UiKitIndex() {
  return (
    <ThemeProvider>
      <Navbar />
      <div className="w-full py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="text-left">
            <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">UI Kit</h1>
            <p className="mt-2 max-w-2xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">
              HeroUI's free component catalog, studied and rebuilt in this kit's own tokens — not installed as a dependency. Application/form
              UI, separate from the marketing-page library.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {UI_KIT_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to={`/ui-kit/${c.slug}`}
                className="flex flex-col gap-2 rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-left transition-colors hover:border-[var(--color-amber)]"
              >
                <h2 className="text-xl font-light text-white light:text-black">{c.label}</h2>
                <p className="text-sm text-white/55 light:text-black/55">{descriptions[c.slug]}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
