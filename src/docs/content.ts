// The docs for every component: the master copy of "how to use it".
// Started from the Figma docs panels (step 4), then extended with Do lists.
// Edit this file to change the docs site; Figma links here with "View docs".

export type Prop = [name: string, values: string, note: string];
export type ComponentDoc = {
  slug: string;
  name: string;
  group: "Actions" | "Forms" | "Data display" | "Feedback" | "Overlays" | "Navigation" | "Layout";
  core: boolean;
  what: string;
  spec: string;
  use: string[];
  do: string[];
  dont: string[];
  a11y: string[];
  props: Prop[];
  code: string;
  file: string;
  figma: string | null;
};

export const GROUPS = ["Actions", "Forms", "Data display", "Feedback", "Overlays", "Navigation", "Layout"] as const;

export const COMPONENTS: ComponentDoc[] = [
  {
    "slug": "button",
    "name": "Button",
    "group": "Actions",
    "core": true,
    "what": "Starts an action: save, send, delete, ask the AI. The words say what will happen.",
    "spec": "Six shadcn variants plus ai (Ember, for AI actions only). Sizes sm 32, default 36, lg 40, and icon.",
    "use": [
      "default (Ink) for the one main action in an area",
      "secondary or outline for the other actions next to it",
      "ghost in toolbars, table rows and dense places",
      "link for an action inside a sentence",
      "destructive only for delete or anything that cannot be undone",
      "ai only for AI actions (Ember is saved for AI)"
    ],
    "do": [
      "Start the label with a verb that says what happens: \"Send invoice\", \"Save changes\"",
      "Use one default button per area, and outline or ghost for the rest",
      "Put the main action on the right in dialogs and card footers",
      "Show a Spinner inside the button while it works, and keep the label"
    ],
    "dont": [
      "Two default buttons side by side: pick the main one",
      "ai colour on actions that are not AI",
      "link for actions that change data",
      "Icon-only buttons without a tooltip",
      "Vague words like \"OK\" or \"Submit\""
    ],
    "a11y": [
      "Never remove the focus ring: keyboard users need it",
      "Icon-only buttons need a name (aria-label)",
      "On phones give buttons at least 44px of tap space (lg + spacing)",
      "Text on every variant passes WCAG AA contrast"
    ],
    "props": [
      [
        "variant",
        "default · destructive · outline · secondary · ghost · link · ai",
        "The look. ai is ours, the rest are shadcn."
      ],
      [
        "size",
        "default 36 · sm 32 · lg 40 · icon 36×36",
        "Height comes from size/control-* variables."
      ],
      [
        "label",
        "text",
        "In code this is the text between the tags."
      ],
      [
        "showIcon + icon",
        "on/off · any Lucide icon",
        "In code, put the icon before the text."
      ],
      [
        "state",
        "default · hover · focus · disabled",
        "Figma only. Code: browser hover/focus, and the disabled prop."
      ]
    ],
    "code": "<Button variant=\"outline\" size=\"sm\">\n  <Plus /> Add item\n</Button>",
    "file": "src/components/ui/button.tsx",
    "figma": "Button"
  },
  {
    "slug": "button-group",
    "name": "Button group",
    "group": "Actions",
    "core": false,
    "what": "Several outline buttons joined into one bar.",
    "spec": "Buttons joined together, sharing borders.",
    "use": [
      "Related actions or a small set of views (Day / Week / Month)"
    ],
    "do": [
      "Group 2 to 4 closely related actions that act on the same thing",
      "Keep every button in the group the same variant and size",
      "Give the group a label for screen readers (aria-label)"
    ],
    "dont": [
      "Unrelated actions",
      "Picking one that stays pressed: use Toggle group"
    ],
    "a11y": [
      "Grouped with role=\"group\" and a label"
    ],
    "props": [
      [
        "labels",
        "Button label on each",
        "Change on each button."
      ]
    ],
    "code": "<ButtonGroup>\n  <Button variant=\"outline\">Day</Button>\n  <Button variant=\"outline\">Week</Button>\n</ButtonGroup>",
    "file": "src/components/ui/button-group.tsx",
    "figma": "Button group"
  },
  {
    "slug": "toggle",
    "name": "Toggle & Toggle group",
    "group": "Actions",
    "core": false,
    "what": "A button that stays pressed until you press it again, like Bold. Toggle group joins several.",
    "spec": "On/off buttons. Toggle group joins them; on uses the accent fill.",
    "use": [
      "Text formatting and view options (grid / list)",
      "Toggle group type=\"single\" for picking one view"
    ],
    "do": [
      "Use for options that stay on, like Bold or Grid view",
      "Use Toggle group type=\"single\" when only one view can be on",
      "Add a tooltip to icon-only toggles"
    ],
    "dont": [
      "Settings that save: use a Switch",
      "Actions that happen once: use a Button"
    ],
    "a11y": [
      "Icon-only toggles need aria-label",
      "Pressed is shown by fill, not colour of the icon alone"
    ],
    "props": [
      [
        "variant",
        "default · outline",
        "Same as shadcn."
      ],
      [
        "pressed",
        "false · true",
        "Same name in code."
      ],
      [
        "label + showLabel",
        "text · on/off",
        "Icon-only by default."
      ],
      [
        "state",
        "default · hover · focus · disabled",
        "Figma only."
      ]
    ],
    "code": "<ToggleGroup type=\"multiple\">\n  <ToggleGroupItem value=\"bold\" aria-label=\"Bold\"><Bold /></ToggleGroupItem>\n</ToggleGroup>",
    "file": "src/components/ui/toggle.tsx",
    "figma": "Toggle & Toggle group"
  },
  {
    "slug": "input",
    "name": "Input & Field",
    "group": "Forms",
    "core": true,
    "what": "A box for typing one line: names, emails, amounts, search. Field adds the label and the help or error text around it.",
    "spec": "Field stacks a label, the control, help text and an error with an 8px gap.",
    "use": [
      "Field for forms: the label stays visible while typing",
      "Input alone for search bars and inline table edits",
      "Help text for format hints (e.g. \"DD/MM/YYYY\")",
      "invalid with an error that says how to fix it"
    ],
    "do": [
      "Wrap every input in a Field with a visible label",
      "Size the box to the answer: short for postcodes, wide for emails",
      "Put format hints in help text under the box",
      "Write errors that say how to fix it: \"Enter an amount above £0\""
    ],
    "dont": [
      "Placeholder as the only label: it disappears when typing",
      "Red border without an error message",
      "Disabled fields for things people need to read: show text instead",
      "Long paragraphs: use a Textarea"
    ],
    "a11y": [
      "Every Input needs a label (Field gives you one)",
      "Errors are in words, not colour only",
      "Border uses the input grey: 3:1 contrast on page and card",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "placeholder",
        "text",
        "Hint shown when empty, in muted grey."
      ],
      [
        "value",
        "text",
        "What the person typed (filled=true)."
      ],
      [
        "showIcon + icon",
        "on/off · search, mail, ...",
        "Small leading icon, muted grey."
      ],
      [
        "state",
        "default · focus · invalid · disabled",
        "Figma only. Code: browser focus, aria-invalid, disabled."
      ],
      [
        "Field: label, description, error",
        "text",
        "shadcn FieldLabel, FieldDescription, FieldError."
      ],
      [
        "Field: invalid",
        "false · true",
        "Code: data-invalid on Field + aria-invalid on Input."
      ]
    ],
    "code": "<Field>\n  <FieldLabel htmlFor=\"email\">Email</FieldLabel>\n  <Input id=\"email\" type=\"email\" placeholder=\"you@company.com\" />\n  <FieldDescription>We will only use this for receipts.</FieldDescription>\n</Field>",
    "file": "src/components/ui/input.tsx",
    "figma": "Input & Field"
  },
  {
    "slug": "label",
    "name": "Label",
    "group": "Forms",
    "core": false,
    "what": "The name of a form control. Clicking it focuses or ticks the control.",
    "spec": "",
    "use": [
      "Above Inputs, Selects and Textareas (Field does this for you)",
      "Beside Checkboxes, Switches and Radios"
    ],
    "do": [
      "Keep labels short: one to three words",
      "Connect every label to its control so clicking it works",
      "Use sentence case: \"Email address\", not \"Email Address\""
    ],
    "dont": [
      "Placeholders instead of labels",
      "Long sentences: put details in help text"
    ],
    "a11y": [
      "Always connect it with htmlFor",
      "Body strong on page passes AA"
    ],
    "props": [
      [
        "label",
        "text",
        "Same text in code."
      ],
      [
        "state",
        "default · disabled",
        "Follows the control."
      ]
    ],
    "code": "<Label htmlFor=\"email\">Email</Label>",
    "file": "src/components/ui/label.tsx",
    "figma": "Label"
  },
  {
    "slug": "textarea",
    "name": "Textarea",
    "group": "Forms",
    "core": false,
    "what": "A box for longer text: notes, messages, descriptions. Grows with the text in code.",
    "spec": "Same border, surface and focus ring as Input. Grows with its content.",
    "use": [
      "Anything longer than one line",
      "Inside a Field, with a label and help text",
      "Help text for limits (\"Up to 500 characters\")"
    ],
    "do": [
      "Use it for answers longer than one line",
      "Show a character limit in help text when there is one",
      "Start it tall enough for the expected answer (3+ lines)"
    ],
    "dont": [
      "One-line answers: use Input",
      "Placeholder as the label",
      "Tiny boxes that hide what people wrote"
    ],
    "a11y": [
      "Needs a label (use Field)",
      "Errors in words, not colour only",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "placeholder · value",
        "text",
        "Same as Input."
      ],
      [
        "state",
        "default · focus · invalid · disabled",
        "Figma only."
      ]
    ],
    "code": "<Textarea placeholder=\"Write a note for the client…\" />",
    "file": "src/components/ui/textarea.tsx",
    "figma": "Textarea"
  },
  {
    "slug": "checkbox",
    "name": "Checkbox",
    "group": "Forms",
    "core": true,
    "what": "Lets people turn one option on or off, or pick several from a list. Comes with its label.",
    "spec": "16px box, primary when checked.",
    "use": [
      "Several choices that can all be on (filters, settings)",
      "A single yes/no that is saved when the form is submitted",
      "indeterminate (dash) for a \"select all\" when only some are on"
    ],
    "do": [
      "Write labels as positive statements: \"Email me a weekly summary\"",
      "Stack checkboxes vertically, one per line",
      "Use the dash (indeterminate) state for a \"select all\" when only some are ticked"
    ],
    "dont": [
      "Settings that apply instantly: use a Switch",
      "Picking one from many: use radio buttons or Select",
      "Checkbox without a label",
      "Negative labels like \"Don't send emails\""
    ],
    "a11y": [
      "Clicking the label also ticks the box (htmlFor)",
      "Box border uses the input grey: 3:1 contrast",
      "On phones the whole row is the tap target: give it 44px height",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "checked",
        "false · true · indeterminate",
        "Same name in code."
      ],
      [
        "label + showLabel",
        "text · on/off",
        "Code: a <Label htmlFor> next to the Checkbox."
      ],
      [
        "state",
        "default · focus · invalid · disabled",
        "Figma only. Code: browser focus, aria-invalid, disabled."
      ]
    ],
    "code": "<div className=\"flex items-center gap-2\">\n  <Checkbox id=\"terms\" />\n  <Label htmlFor=\"terms\">Accept terms</Label>\n</div>",
    "file": "src/components/ui/checkbox.tsx",
    "figma": "Checkbox"
  },
  {
    "slug": "radio-group",
    "name": "Radio group",
    "group": "Forms",
    "core": false,
    "what": "Pick exactly one from a short list where every option is visible.",
    "spec": "16px circle, primary dot when chosen.",
    "use": [
      "2 to 5 options, one answer",
      "When people should compare the options side by side"
    ],
    "do": [
      "Use for 2 to 5 options where exactly one is picked",
      "Pre-select the most common or safest option",
      "Put the options in a logical order (smallest to largest, most to least used)"
    ],
    "dont": [
      "Several answers: use Checkboxes",
      "Long lists: use Select",
      "A group with nothing picked by default, unless \"none\" is a real answer"
    ],
    "a11y": [
      "Arrow keys move between options",
      "The chosen one shows a dot, not only colour",
      "Give the group a heading or legend"
    ],
    "props": [
      [
        "checked",
        "false · true",
        "In code the group holds the value."
      ],
      [
        "label",
        "text",
        "A <Label> next to each item."
      ],
      [
        "state",
        "default · focus · invalid · disabled",
        "Figma only."
      ]
    ],
    "code": "<RadioGroup defaultValue=\"monthly\">\n  <div className=\"flex items-center gap-2\">\n    <RadioGroupItem value=\"monthly\" id=\"m\" />\n    <Label htmlFor=\"m\">Monthly billing</Label>\n  </div>\n</RadioGroup>",
    "file": "src/components/ui/radio-group.tsx",
    "figma": "Radio group"
  },
  {
    "slug": "switch",
    "name": "Switch",
    "group": "Forms",
    "core": true,
    "what": "Turns a setting on or off straight away, like a light switch.",
    "spec": "32 × 18 track. Primary when on.",
    "use": [
      "Settings that apply instantly (notifications, dark mode)",
      "A single on/off with a clear label"
    ],
    "do": [
      "Use for settings that apply the moment they flip",
      "Label the setting, not the state: \"Notifications\", not \"On\"",
      "Put the switch next to its label, on the same line"
    ],
    "dont": [
      "Choices saved later with a Save button: use a Checkbox",
      "Switches without a label",
      "Labels that change with the state"
    ],
    "a11y": [
      "On is shown by position and colour, not colour alone",
      "Clicking the label also flips it",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "checked",
        "false · true",
        "Same name in code."
      ],
      [
        "label + showLabel",
        "text · on/off",
        "A <Label> next to the Switch."
      ],
      [
        "state",
        "default · focus · disabled",
        "Figma only."
      ]
    ],
    "code": "<div className=\"flex items-center gap-2\">\n  <Switch id=\"email\" />\n  <Label htmlFor=\"email\">Email notifications</Label>\n</div>",
    "file": "src/components/ui/switch.tsx",
    "figma": "Switch"
  },
  {
    "slug": "select",
    "name": "Select",
    "group": "Forms",
    "core": true,
    "what": "Pick one option from a list that opens from a closed box. Good when there are 5 to 15 options.",
    "spec": "Click to open. Menus use the popover surface and shadow-md.",
    "use": [
      "5 to 15 options, one answer",
      "Inside a Field, with a label",
      "sm size in toolbars and filters"
    ],
    "do": [
      "Use for 5 to 15 options with one answer",
      "Show a placeholder that hints at the choice: \"Choose a currency\"",
      "Sort options in a logical order (alphabetical, by size, or most used first)"
    ],
    "dont": [
      "2 to 4 options: show them as a Radio group",
      "Very long lists: use a Combobox",
      "Actions in the list: use a Dropdown menu"
    ],
    "a11y": [
      "Works with the keyboard: arrows move, Enter picks",
      "The chosen value is read out when the menu is closed",
      "The chosen item shows a tick, not only colour"
    ],
    "props": [
      [
        "size",
        "default 36 · sm 32",
        "Same as shadcn SelectTrigger."
      ],
      [
        "placeholder · value",
        "text",
        "SelectValue."
      ],
      [
        "state",
        "default · focus · invalid · disabled",
        "Figma only."
      ],
      [
        "Item: selected · state",
        "false/true · default, highlighted, disabled",
        "highlighted = mouse or keyboard is on it."
      ]
    ],
    "code": "<Select>\n  <SelectTrigger><SelectValue placeholder=\"Select a plan\" /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value=\"business\">Business</SelectItem>\n  </SelectContent>\n</Select>",
    "file": "src/components/ui/select.tsx",
    "figma": "Select"
  },
  {
    "slug": "combobox",
    "name": "Combobox",
    "group": "Forms",
    "core": false,
    "what": "A Select you can type into to filter a long list.",
    "spec": "A select you can type into: Popover with a Command list inside.",
    "use": [
      "Long lists: clients, countries, currencies"
    ],
    "do": [
      "Use for long lists people search by name: clients, countries",
      "Write a clear search placeholder: \"Search clients…\"",
      "Show a friendly empty message when nothing matches"
    ],
    "dont": [
      "Fewer than 10 options: use Select"
    ],
    "a11y": [
      "role=\"combobox\" on the trigger",
      "Typing filters, arrows move, Enter picks"
    ],
    "props": [
      [
        "filled",
        "false · true",
        "Placeholder or chosen value."
      ]
    ],
    "code": "<Popover>\n  <PopoverTrigger asChild><Button variant=\"outline\" role=\"combobox\">Select client…<ChevronsUpDown /></Button></PopoverTrigger>\n  <PopoverContent><Command>…</Command></PopoverContent>\n</Popover>",
    "file": "src/components/ui/combobox.tsx",
    "figma": "Combobox"
  },
  {
    "slug": "slider",
    "name": "Slider",
    "group": "Forms",
    "core": false,
    "what": "Drag a knob along a line to pick a number in a range.",
    "spec": "Muted track, primary range, 16px thumb.",
    "use": [
      "Settings where rough values are fine (volume, budget alert %)",
      "Show the chosen value as text"
    ],
    "do": [
      "Show the chosen value as text next to the slider",
      "Use sensible steps (5, 10, 25) instead of every number",
      "Use two thumbs for a range (min and max)"
    ],
    "dont": [
      "Exact numbers: use an Input",
      "Tiny ranges (1 to 3): use Radio or Toggle group"
    ],
    "a11y": [
      "Arrow keys move it, Home/End jump to the ends",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "state",
        "default · focus · disabled",
        "Figma only. Resize the range to move the knob."
      ]
    ],
    "code": "<Slider defaultValue={[50]} max={100} step={1} />",
    "file": "src/components/ui/slider.tsx",
    "figma": "Slider"
  },
  {
    "slug": "input-group",
    "name": "Input group",
    "group": "Forms",
    "core": false,
    "what": "An Input with extra pieces inside its border: a prefix, an icon or a small button.",
    "spec": "An input with icons, text or buttons inside its border.",
    "use": [
      "Currency (£), URLs (https://), copy buttons, search with a shortcut"
    ],
    "do": [
      "Use prefixes and suffixes for units: £, %, https://",
      "Keep the add-ons short: an icon, a symbol or one word",
      "Still give the input a label above it"
    ],
    "dont": [
      "Long labels inside the box: use Field"
    ],
    "a11y": [
      "Prefix text is not the label: still use a Label"
    ],
    "props": [
      [
        "start · value",
        "text",
        ""
      ],
      [
        "showStart · showEnd",
        "on/off",
        ""
      ]
    ],
    "code": "<InputGroup>\n  <InputGroupAddon>https://</InputGroupAddon>\n  <InputGroupInput placeholder=\"example.com\" />\n  <InputGroupAddon align=\"inline-end\"><InputGroupButton>Copy</InputGroupButton></InputGroupAddon>\n</InputGroup>",
    "file": "src/components/ui/input-group.tsx",
    "figma": "Input group"
  },
  {
    "slug": "input-otp",
    "name": "Input OTP",
    "group": "Forms",
    "core": false,
    "what": "One box per digit for one-time codes sent by text or email.",
    "spec": "One box per digit, for verification codes.",
    "use": [
      "Sign-in and payment confirmation codes"
    ],
    "do": [
      "Match the number of boxes to the code length",
      "Let people paste the whole code at once",
      "Say where the code was sent: \"We sent a code to ••• 4102\""
    ],
    "dont": [
      "Passwords or long numbers"
    ],
    "a11y": [
      "Paste fills all boxes",
      "autocomplete=\"one-time-code\""
    ],
    "props": [
      [
        "filled",
        "false · true",
        ""
      ],
      [
        "active",
        "false · true",
        "The box being typed in."
      ],
      [
        "digit",
        "text",
        ""
      ]
    ],
    "code": "<InputOTP maxLength={6}>\n  <InputOTPGroup><InputOTPSlot index={0} />…</InputOTPGroup>\n  <InputOTPSeparator />\n  <InputOTPGroup>…</InputOTPGroup>\n</InputOTP>",
    "file": "src/components/ui/input-otp.tsx",
    "figma": "Input OTP"
  },
  {
    "slug": "date-picker",
    "name": "Date picker",
    "group": "Forms",
    "core": false,
    "what": "An outline button showing a date that opens a Calendar.",
    "spec": "A button that opens the Calendar in a Popover.",
    "use": [
      "Forms with a date field (due date, start date)"
    ],
    "do": [
      "Show the chosen date in words on the button: \"17 Dec 2026\"",
      "Open the calendar on the month people most likely need",
      "Use with a Field label like any other input"
    ],
    "dont": [
      "Dates people know by heart: allow typing too"
    ],
    "a11y": [
      "The button text says the chosen date in words"
    ],
    "props": [
      [
        "filled",
        "false · true",
        "Placeholder or chosen date."
      ]
    ],
    "code": "<Popover>\n  <PopoverTrigger asChild><Button variant=\"outline\"><CalendarIcon /> {date ? format(date, \"PPP\") : \"Pick a date\"}</Button></PopoverTrigger>\n  <PopoverContent><Calendar mode=\"single\" … /></PopoverContent>\n</Popover>",
    "file": "src/components/ui/date-picker.tsx",
    "figma": "Date picker"
  },
  {
    "slug": "calendar",
    "name": "Calendar",
    "group": "Forms",
    "core": false,
    "what": "A month of days for picking a date or a range of dates.",
    "spec": "Pick a day. Today on accent, the chosen day in primary.",
    "use": [
      "Inside a Date picker popover",
      "Booking and scheduling screens (range)"
    ],
    "do": [
      "Use range mode for bookings and reports (start and end)",
      "Grey out days that can't be picked",
      "Show it inside a Date picker in forms"
    ],
    "dont": [
      "Birthdays or dates far away: let people type the date"
    ],
    "a11y": [
      "Arrow keys move between days",
      "Today and selected differ by fill, not colour of text alone"
    ],
    "props": [
      [
        "Day: type",
        "default · today · selected · range-middle · outside · disabled",
        "Set by the calendar in code."
      ],
      [
        "Day: day",
        "text",
        "The number."
      ]
    ],
    "code": "<Calendar mode=\"single\" selected={date} onSelect={setDate} />",
    "file": "src/components/ui/calendar.tsx",
    "figma": "Calendar"
  },
  {
    "slug": "badge",
    "name": "Badge",
    "group": "Data display",
    "core": false,
    "what": "A small tag that labels something: a status, a count, a version. It is not clickable.",
    "spec": "Shadcn variants plus soft status colours and ai.",
    "use": [
      "Status in tables and lists (Paid, Overdue, Draft)",
      "success, warning, info with an icon: status needs icon + words",
      "ai only to mark AI-made content",
      "outline for quiet info like versions or categories"
    ],
    "do": [
      "Use one or two words: \"Paid\", \"Overdue\", \"Beta\"",
      "Pair status badges with an icon so meaning isn't colour alone",
      "Use the same badge for the same status everywhere in the product"
    ],
    "dont": [
      "Badges as buttons: they look clickable but are not",
      "More than 2 badges on one item",
      "Long text: keep it to one or two words",
      "Colour alone to show meaning: turn the icon on"
    ],
    "a11y": [
      "Status badges always have words, not only colour",
      "Soft status colours pass AA with their -text colour",
      "Screen readers read the words, so make them clear on their own"
    ],
    "props": [
      [
        "variant",
        "default · secondary · destructive · outline · success · warning · info · ai",
        "First 4 are shadcn, the rest are ours."
      ],
      [
        "label",
        "text",
        "Shown in small caps (Label style)."
      ],
      [
        "showIcon",
        "on/off",
        "Each status has its own icon. Swap it in the layer if you need another."
      ]
    ],
    "code": "<Badge variant=\"success\">\n  <CircleCheck /> Paid\n</Badge>",
    "file": "src/components/ui/badge.tsx",
    "figma": "Badge"
  },
  {
    "slug": "card",
    "name": "Card",
    "group": "Data display",
    "core": true,
    "what": "A box that groups related content: a summary, a form, a list. Header, content and footer.",
    "spec": "Card surface, 10px corners, shadow-sm, 24px padding.",
    "use": [
      "Dashboard tiles and summaries",
      "A small form or settings group",
      "Anything that needs a clear edge from the page"
    ],
    "do": [
      "Group one topic per card, with a clear title",
      "Put actions in the footer, the main one first",
      "Keep cards in a grid with equal gaps (space-24)"
    ],
    "dont": [
      "Cards inside cards",
      "Extra or heavier shadows: cards use shadow-sm only",
      "A whole page in one card"
    ],
    "a11y": [
      "The title is a heading: keep the heading order on the page",
      "Footer buttons follow the Button rules (one main action)"
    ],
    "props": [
      [
        "title + description",
        "text",
        "CardTitle (Heading 3) and CardDescription."
      ],
      [
        "showDescription · showFooter",
        "on/off",
        "Hide the parts you do not need."
      ],
      [
        "content",
        "swap",
        "Swap the dashed slot for your own component."
      ]
    ],
    "code": "<Card>\n  <CardHeader>\n    <CardTitle>Invoice review</CardTitle>\n    <CardDescription>3 invoices need approval.</CardDescription>\n  </CardHeader>\n  <CardContent>...</CardContent>\n  <CardFooter><Button>Review</Button></CardFooter>\n</Card>",
    "file": "src/components/ui/card.tsx",
    "figma": "Card"
  },
  {
    "slug": "avatar",
    "name": "Avatar",
    "group": "Data display",
    "core": false,
    "what": "A small round picture that stands for a person or team. Shows initials or an icon when there is no photo.",
    "spec": "Round, 32px by default. Initials on muted when there's no photo.",
    "use": [
      "Next to names in lists, comments and menus",
      "sm in dense tables, lg in profiles"
    ],
    "do": [
      "Show the person's name next to it, or in a tooltip",
      "Use initials on muted when there's no photo",
      "Stack avatars with a background ring to show a team"
    ],
    "dont": [
      "Avatars without the name nearby, unless there is a tooltip",
      "Square avatars for people: keep squares for companies"
    ],
    "a11y": [
      "Photos need alt text (the person’s name)",
      "Initials on muted pass AA"
    ],
    "props": [
      [
        "size",
        "sm 24 · default 32 · lg 40",
        "32 and 40 are linked to size/control-*."
      ],
      [
        "type",
        "initials · icon",
        "Code: AvatarImage with AvatarFallback."
      ],
      [
        "initials",
        "text",
        "Two letters."
      ]
    ],
    "code": "<Avatar>\n  <AvatarImage src=\"/parul.jpg\" alt=\"Parul\" />\n  <AvatarFallback>PS</AvatarFallback>\n</Avatar>",
    "file": "src/components/ui/avatar.tsx",
    "figma": "Avatar"
  },
  {
    "slug": "table",
    "name": "Table",
    "group": "Data display",
    "core": false,
    "what": "Rows and columns of data, like invoices or users.",
    "spec": "Muted header text, border between rows, accent on hover.",
    "use": [
      "Comparing many items with the same fields",
      "Numbers right-aligned, IDs in the Data style",
      "Status as Badges in your designs"
    ],
    "do": [
      "Right-align numbers and use tabular figures",
      "Show IDs and codes in the Data text style",
      "Use Badges for status and a ghost menu button for row actions"
    ],
    "dont": [
      "Layouts: tables are for data only",
      "More than 7 or 8 columns on small screens"
    ],
    "a11y": [
      "Use real table markup so screen readers read headers",
      "Give the table a caption"
    ],
    "props": [
      [
        "type",
        "header · row",
        "TableHeader/TableHead or TableBody/TableCell."
      ],
      [
        "state",
        "default · hover · selected",
        "selected = data-state=\"selected\"."
      ],
      [
        "col1 … col4",
        "text",
        "Cell text for the row."
      ]
    ],
    "code": "<Table>\n  <TableCaption>Invoices from the last 30 days.</TableCaption>\n  <TableHeader><TableRow><TableHead>Invoice</TableHead>…</TableRow></TableHeader>\n  <TableBody><TableRow><TableCell>INV-2041</TableCell>…</TableRow></TableBody>\n</Table>",
    "file": "src/components/ui/table.tsx",
    "figma": "Table"
  },
  {
    "slug": "item",
    "name": "Item",
    "group": "Data display",
    "core": false,
    "what": "One row of content: a picture or icon, a title, a line of detail and actions.",
    "spec": "A flexible list row: media, title, description, actions.",
    "use": [
      "Lists of cards, files, people, integrations",
      "outline for separate items, muted for highlighted ones"
    ],
    "do": [
      "Use for lists of people, files, invoices or integrations",
      "Keep the title to one line and the description to one or two",
      "Put one clear action on the right"
    ],
    "dont": [
      "Data with many fields: use Table"
    ],
    "a11y": [
      "If the whole row is clickable, make it one link (asChild)"
    ],
    "props": [
      [
        "variant",
        "default · outline · muted",
        "Same as shadcn."
      ],
      [
        "size",
        "default · sm",
        "sm is tighter."
      ],
      [
        "title · description",
        "text",
        "ItemTitle, ItemDescription."
      ],
      [
        "showMedia · showActions",
        "on/off",
        "Hide the parts you do not need."
      ]
    ],
    "code": "<Item variant=\"outline\">\n  <ItemMedia variant=\"icon\"><CreditCard /></ItemMedia>\n  <ItemContent>\n    <ItemTitle>Visa ending 4242</ItemTitle>\n    <ItemDescription>Expires 08/28</ItemDescription>\n  </ItemContent>\n  <ItemActions><Button size=\"sm\" variant=\"outline\">Edit</Button></ItemActions>\n</Item>",
    "file": "src/components/ui/item.tsx",
    "figma": "Item"
  },
  {
    "slug": "kbd",
    "name": "Kbd",
    "group": "Data display",
    "core": false,
    "what": "Shows a keyboard key or shortcut, like ⌘K.",
    "spec": "Keyboard keys, in mono on muted.",
    "use": [
      "In menus, tooltips and help text",
      "Group keys for a shortcut"
    ],
    "do": [
      "Show shortcuts next to menu items and in tooltips",
      "Use symbols people know: ⌘, ⇧, Esc",
      "Group the keys of one shortcut together"
    ],
    "dont": [
      "Shortcuts people cannot use on phones as the only way"
    ],
    "a11y": [
      "Screen readers read the symbol: add words where it matters (\"Command K\")"
    ],
    "props": [
      [
        "key",
        "text",
        "One key per Kbd."
      ]
    ],
    "code": "<KbdGroup>\n  <Kbd>⌘</Kbd><Kbd>K</Kbd>\n</KbdGroup>",
    "file": "src/components/ui/kbd.tsx",
    "figma": "Kbd"
  },
  {
    "slug": "chart",
    "name": "Chart",
    "group": "Data display",
    "core": false,
    "what": "Bars, lines and areas for numbers over time, in our six chart colours.",
    "spec": "Charts use the chart-1 to chart-6 colour jobs, so they switch with the theme.",
    "use": [
      "chart-1 for the main series, then 2, 3… in order",
      "Legend and tooltip for every chart with 2+ series"
    ],
    "do": [
      "Use chart-1 for the main series, then chart-2, chart-3 in order",
      "Give every chart a title that says what it shows",
      "Add a legend when there are 2 or more series"
    ],
    "dont": [
      "Ember/orange in charts (AI only)",
      "More than 6 series",
      "Colour as the only way to tell series apart: add labels"
    ],
    "a11y": [
      "Give the chart a text summary",
      "Chart colours were checked for contrast in step 2"
    ],
    "props": [
      [
        "title · description",
        "text",
        "Card header."
      ],
      [
        "Legend item: label",
        "text",
        "Change the square colour on the layer."
      ]
    ],
    "code": "<ChartContainer config={chartConfig}>\n  <BarChart data={data}>\n    <Bar dataKey=\"paid\" fill=\"var(--chart-1)\" radius={4} />\n    <ChartTooltip content={<ChartTooltipContent />} />\n  </BarChart>\n</ChartContainer>",
    "file": "src/components/ui/chart.tsx",
    "figma": "Chart"
  },
  {
    "slug": "separator",
    "name": "Separator",
    "group": "Data display",
    "core": false,
    "what": "A thin line that splits content into groups.",
    "spec": "A 1px line in the border colour, horizontal or vertical.",
    "use": [
      "Between groups in menus and cards",
      "Vertical, between inline links or toolbar groups"
    ],
    "do": [
      "Use to split groups, not every row",
      "Use vertical separators between inline links or toolbar groups"
    ],
    "dont": [
      "A line between every row: use space instead",
      "Thick or coloured lines"
    ],
    "a11y": [
      "Purely visual by default (decorative)"
    ],
    "props": [
      [
        "orientation",
        "horizontal · vertical",
        "Same name in code."
      ]
    ],
    "code": "<Separator />\n<Separator orientation=\"vertical\" />",
    "file": "src/components/ui/separator.tsx",
    "figma": "Separator"
  },
  {
    "slug": "empty",
    "name": "Empty",
    "group": "Data display",
    "core": false,
    "what": "What people see when a list or page has nothing in it yet. Says why, and what to do next.",
    "spec": "When there's nothing yet: icon, title, one line, one action.",
    "use": [
      "First-time screens",
      "Search with no results",
      "Cleared lists"
    ],
    "do": [
      "Say what will appear here and why it's empty",
      "Give one clear next step, like \"Create project\"",
      "Use a simple icon that matches the content"
    ],
    "dont": [
      "Blank areas with no message",
      "Jokes when something failed: say what happened"
    ],
    "a11y": [
      "The title is a heading",
      "One main action"
    ],
    "props": [
      [
        "outline",
        "false · true",
        "Dashed border, for empty areas inside a page."
      ],
      [
        "title · description",
        "text",
        "EmptyTitle, EmptyDescription."
      ],
      [
        "showActions",
        "on/off",
        "Buttons for the next step."
      ]
    ],
    "code": "<Empty>\n  <EmptyHeader>\n    <EmptyMedia variant=\"icon\"><Search /></EmptyMedia>\n    <EmptyTitle>No invoices yet</EmptyTitle>\n    <EmptyDescription>…</EmptyDescription>\n  </EmptyHeader>\n  <EmptyContent><Button>Create invoice</Button></EmptyContent>\n</Empty>",
    "file": "src/components/ui/empty.tsx",
    "figma": "Empty"
  },
  {
    "slug": "carousel",
    "name": "Carousel",
    "group": "Data display",
    "core": false,
    "what": "A row of slides you move through with arrows or a swipe.",
    "spec": "Slides you swipe or step through with arrows.",
    "use": [
      "Onboarding tips, image galleries, featured items"
    ],
    "do": [
      "Use for a few nice-to-see items, like tips or images",
      "Show part of the next slide so people know there's more",
      "Keep it to 3 to 7 slides"
    ],
    "dont": [
      "Important content: many people never see slide 2",
      "Auto-playing slides"
    ],
    "a11y": [
      "Arrow buttons need names (Previous slide, Next slide)",
      "Works with arrow keys"
    ],
    "props": [
      [
        "Slide: label",
        "text",
        "Placeholder number; replace with your content."
      ]
    ],
    "code": "<Carousel>\n  <CarouselContent>\n    <CarouselItem>…</CarouselItem>\n  </CarouselContent>\n  <CarouselPrevious />\n  <CarouselNext />\n</Carousel>",
    "file": "src/components/ui/carousel.tsx",
    "figma": "Carousel"
  },
  {
    "slug": "aspect-ratio",
    "name": "Aspect ratio",
    "group": "Layout",
    "core": false,
    "what": "Keeps a box at a fixed shape, like 16:9, whatever its width.",
    "spec": "Keeps a box at a fixed shape (here 16:9). Behaviour only.",
    "use": [
      "Images, videos and maps",
      "Thumbnails in a grid that must line up"
    ],
    "do": [
      "Use for images, videos and maps that must keep their shape",
      "Pick common shapes: 16:9 for video, 1:1 for avatars, 4:3 for photos"
    ],
    "dont": [
      "Text content: it may get cut off",
      "Odd shapes nobody recognises"
    ],
    "a11y": [
      "Images inside still need alt text"
    ],
    "props": [
      [
        "ratio",
        "a number, e.g. 16 / 9",
        "Width divided by height."
      ]
    ],
    "code": "<AspectRatio ratio={16 / 9}>\n  <img src=\"…\" alt=\"Office\" />\n</AspectRatio>",
    "file": "src/components/ui/aspect-ratio.tsx",
    "figma": null
  },
  {
    "slug": "alert",
    "name": "Alert",
    "group": "Feedback",
    "core": true,
    "what": "A message inside the page that tells people something important: an error, a warning, good news, a tip.",
    "spec": "Default and destructive from shadcn, plus success, warning, info and ai.",
    "use": [
      "destructive for problems that block the person",
      "warning for things that will become a problem",
      "success to confirm something worked",
      "info for neutral news, ai for AI results"
    ],
    "do": [
      "Lead with a short title that says what happened",
      "Say what to do next in the description",
      "Place it near the thing it's about, at the top of the area",
      "Pick the variant by meaning: destructive, warning, success, info, ai"
    ],
    "dont": [
      "Several alerts stacked: combine them",
      "Alerts for small hints: use help text",
      "Only colour: keep the icon and a clear title",
      "Pop-up style: alerts sit in the page, use a Toast for quick confirmations"
    ],
    "a11y": [
      "Use role=\"alert\" only for urgent errors",
      "Title says what happened, description says what to do",
      "Status text colours pass AA on the card colour"
    ],
    "props": [
      [
        "variant",
        "default · destructive · success · warning · info · ai",
        "First 2 are shadcn, the rest are ours."
      ],
      [
        "title + description",
        "text",
        "AlertTitle and AlertDescription."
      ],
      [
        "showIcon · showDescription",
        "on/off",
        "Icon is on by default: status is always icon + words."
      ]
    ],
    "code": "<Alert variant=\"destructive\">\n  <CircleX />\n  <AlertTitle>Payment failed</AlertTitle>\n  <AlertDescription>Update your card.</AlertDescription>\n</Alert>",
    "file": "src/components/ui/alert.tsx",
    "figma": "Alert"
  },
  {
    "slug": "toast",
    "name": "Toast",
    "group": "Feedback",
    "core": false,
    "what": "A short message in the corner that confirms something happened, then disappears.",
    "spec": "A short message in the corner that disappears on its own.",
    "use": [
      "Confirming an action (sent, saved, copied)",
      "An Undo button for things that can be reversed",
      "loading while something finishes in the background"
    ],
    "do": [
      "Confirm actions in a few words: \"Invoice sent\"",
      "Add Undo for actions that can be reversed",
      "Use one toast at a time for one action"
    ],
    "dont": [
      "Errors people must fix: use an Alert in the page",
      "Long text or several buttons"
    ],
    "a11y": [
      "Announced by screen readers (aria-live)",
      "Stays long enough to read; pauses on hover"
    ],
    "props": [
      [
        "type",
        "default · success · error · warning · info · loading",
        "Sonner functions."
      ],
      [
        "title · description",
        "text",
        ""
      ],
      [
        "showAction",
        "on/off",
        "One small button."
      ]
    ],
    "code": "toast.success(\"Invoice sent\", {\n  description: \"Northwind Ltd will get it in a minute.\",\n  action: { label: \"Undo\", onClick: undo },\n})",
    "file": "src/components/ui/sonner.tsx",
    "figma": "Toast"
  },
  {
    "slug": "progress",
    "name": "Progress",
    "group": "Feedback",
    "core": false,
    "what": "A bar that shows how much of a task is done.",
    "spec": "8px track in primary at 20%, filled with primary.",
    "use": [
      "Uploads, imports, onboarding steps",
      "Show the % in words next to it"
    ],
    "do": [
      "Show the % or \"3 of 5\" in words next to the bar",
      "Use for tasks with a known length: uploads, imports, onboarding"
    ],
    "dont": [
      "Unknown length: use a Spinner",
      "Showing scores or ratings (that is a meter)"
    ],
    "a11y": [
      "Has role=\"progressbar\" with the value",
      "Say the % in text too"
    ],
    "props": [
      [
        "value",
        "0 · 25 · 50 · 75 · 100",
        "In code any number 0 to 100."
      ]
    ],
    "code": "<Progress value={75} />",
    "file": "src/components/ui/progress.tsx",
    "figma": "Progress"
  },
  {
    "slug": "spinner",
    "name": "Spinner",
    "group": "Feedback",
    "core": false,
    "what": "A turning circle that says \"working on it\".",
    "spec": "A 16px loading icon. Put it inside buttons while something saves.",
    "use": [
      "Inside a button while it saves",
      "Small areas loading for a moment"
    ],
    "do": [
      "Put it inside the button that started the work",
      "Pair it with words: \"Saving…\"",
      "Use for short waits, under a few seconds"
    ],
    "dont": [
      "Whole pages: use Skeletons",
      "More than one spinner on screen"
    ],
    "a11y": [
      "Has role=\"status\" and a hidden \"Loading\" label",
      "Respect reduced motion"
    ],
    "props": [
      [
        "size",
        "default 16 · lg 24",
        "Takes the text colour around it."
      ]
    ],
    "code": "<Button disabled>\n  <Spinner /> Saving…\n</Button>",
    "file": "src/components/ui/spinner.tsx",
    "figma": "Spinner"
  },
  {
    "slug": "skeleton",
    "name": "Skeleton",
    "group": "Feedback",
    "core": false,
    "what": "Grey shapes that stand in for content while it loads, so the page does not jump.",
    "spec": "Muted placeholder that pulses while content loads.",
    "use": [
      "Lists, cards and tables while data loads",
      "Match the size of the real content"
    ],
    "do": [
      "Match the shape and size of the real content",
      "Use for lists, cards and tables while data loads"
    ],
    "dont": [
      "Skeletons for under half a second: show nothing",
      "A spinner and a skeleton together"
    ],
    "a11y": [
      "Tell screen readers it is loading (aria-busy on the area)"
    ],
    "props": [
      [
        "shape",
        "text · circle · block",
        "Resize to fit."
      ]
    ],
    "code": "<Skeleton className=\"h-4 w-60\" />",
    "file": "src/components/ui/skeleton.tsx",
    "figma": "Skeleton"
  },
  {
    "slug": "dialog",
    "name": "Dialog",
    "group": "Overlays",
    "core": true,
    "what": "A box over the page that asks for a decision or a short task. Everything behind it waits.",
    "spec": "Overlay behind, popover surface, shadow-lg. Press Esc or the × to close.",
    "use": [
      "Confirming something risky (delete, send, pay)",
      "A short form that should not leave the page",
      "One clear main action in the footer"
    ],
    "do": [
      "Write the title as a question or clear task: \"Archive project?\"",
      "Name the main button with the action: \"Archive\", not \"OK\"",
      "Keep it short: one decision or a small form",
      "Return focus to the button that opened it when it closes"
    ],
    "dont": [
      "Long forms: use a page",
      "Dialogs on top of dialogs",
      "Information that could be an Alert in the page"
    ],
    "a11y": [
      "Focus moves into the dialog and Esc closes it",
      "The title is read out first: make it a question or clear task",
      "Footer buttons follow the Button rules"
    ],
    "props": [
      [
        "title · description",
        "text",
        "DialogTitle and DialogDescription."
      ],
      [
        "showClose",
        "on/off",
        "The × in the corner."
      ],
      [
        "showContent + content",
        "on/off · swap",
        "Optional slot for a form or details."
      ]
    ],
    "code": "<Dialog>\n  <DialogTrigger asChild><Button variant=\"destructive\">Delete</Button></DialogTrigger>\n  <DialogContent>\n    <DialogHeader>\n      <DialogTitle>Delete this invoice?</DialogTitle>\n      <DialogDescription>…</DialogDescription>\n    </DialogHeader>\n    <DialogFooter>…</DialogFooter>\n  </DialogContent>\n</Dialog>",
    "file": "src/components/ui/dialog.tsx",
    "figma": "Dialog"
  },
  {
    "slug": "alert-dialog",
    "name": "Alert dialog",
    "group": "Overlays",
    "core": false,
    "what": "A Dialog that must be answered before going on. Only the two buttons close it.",
    "spec": "Asks before something that can't be undone. No × button: you must choose.",
    "use": [
      "Deleting, sending or paying: things that cannot be undone",
      "action=destructive when it removes something"
    ],
    "do": [
      "Use only for actions that can't be undone",
      "Say exactly what will be lost in the description",
      "Use a destructive button named after the action: \"Delete workspace\""
    ],
    "dont": [
      "Everyday saves",
      "Vague buttons: say the action (\"Delete workspace\")"
    ],
    "a11y": [
      "Focus starts on Cancel for risky actions",
      "role=\"alertdialog\""
    ],
    "props": [
      [
        "action",
        "default · destructive",
        "The look of the main button."
      ],
      [
        "title · description",
        "text",
        "Say what will happen."
      ]
    ],
    "code": "<AlertDialog>\n  <AlertDialogContent>\n    <AlertDialogHeader><AlertDialogTitle>Delete this workspace?</AlertDialogTitle></AlertDialogHeader>\n    <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Delete</AlertDialogAction></AlertDialogFooter>\n  </AlertDialogContent>\n</AlertDialog>",
    "file": "src/components/ui/alert-dialog.tsx",
    "figma": "Alert dialog"
  },
  {
    "slug": "sheet",
    "name": "Sheet",
    "group": "Overlays",
    "core": false,
    "what": "A panel that slides in from the side for editing or details, while the page stays behind.",
    "spec": "A panel that slides in from the side, over the overlay.",
    "use": [
      "Editing one record from a list",
      "Filters and settings",
      "right for details, left for navigation on phones"
    ],
    "do": [
      "Use for editing one record while the list stays in view",
      "Put Save in the footer, always visible",
      "Slide from the right for details, from the left for navigation"
    ],
    "dont": [
      "Short confirmations: use Alert dialog",
      "Sheets on top of sheets"
    ],
    "a11y": [
      "Focus moves in, Esc closes, focus returns to the trigger"
    ],
    "props": [
      [
        "side",
        "right · left · bottom",
        "Same as SheetContent side."
      ],
      [
        "title · description",
        "text",
        "SheetTitle, SheetDescription."
      ]
    ],
    "code": "<Sheet>\n  <SheetTrigger asChild><Button variant=\"outline\">Edit</Button></SheetTrigger>\n  <SheetContent side=\"right\">\n    <SheetHeader><SheetTitle>Edit client</SheetTitle></SheetHeader>\n  </SheetContent>\n</Sheet>",
    "file": "src/components/ui/sheet.tsx",
    "figma": "Sheet"
  },
  {
    "slug": "drawer",
    "name": "Drawer",
    "group": "Overlays",
    "core": false,
    "what": "A panel that slides up from the bottom, made for phones. Drag the handle to close.",
    "spec": "A panel from the bottom with a grab handle. Best on phones.",
    "use": [
      "Mobile versions of Dialogs and Sheets",
      "Quick actions on phones"
    ],
    "do": [
      "Use on phones instead of a Dialog or Sheet",
      "Keep the main button within thumb reach at the bottom",
      "Include a visible Cancel or Close button"
    ],
    "dont": [
      "Desktop-only screens: use Dialog"
    ],
    "a11y": [
      "Can also close with a button, not only dragging"
    ],
    "props": [
      [
        "title · description",
        "text",
        "DrawerTitle, DrawerDescription."
      ]
    ],
    "code": "<Drawer>\n  <DrawerTrigger asChild><Button>Move money</Button></DrawerTrigger>\n  <DrawerContent>…</DrawerContent>\n</Drawer>",
    "file": "src/components/ui/drawer.tsx",
    "figma": "Drawer"
  },
  {
    "slug": "popover",
    "name": "Popover",
    "group": "Overlays",
    "core": false,
    "what": "A small floating panel that opens from a button, for quick tasks without leaving the page.",
    "spec": "A small floating panel you click to open.",
    "use": [
      "Share settings, filters, small forms",
      "Content people interact with (unlike a Tooltip)"
    ],
    "do": [
      "Use for small tasks: a filter, a budget, share settings",
      "Open it next to the button that triggered it",
      "Keep it to a few fields"
    ],
    "dont": [
      "Big forms: use a Sheet or Dialog",
      "Lists of actions: use a Dropdown menu"
    ],
    "a11y": [
      "Focus moves in, Esc closes",
      "The trigger says what opens"
    ],
    "props": [
      [
        "title · description",
        "text",
        "Optional header."
      ],
      [
        "content",
        "swap",
        "Your own content."
      ]
    ],
    "code": "<Popover>\n  <PopoverTrigger asChild><Button variant=\"outline\">Share</Button></PopoverTrigger>\n  <PopoverContent>…</PopoverContent>\n</Popover>",
    "file": "src/components/ui/popover.tsx",
    "figma": "Popover"
  },
  {
    "slug": "hover-card",
    "name": "Hover card",
    "group": "Overlays",
    "core": false,
    "what": "A preview card that appears when you hover a link, like a profile.",
    "spec": "A preview that appears when you hover a link.",
    "use": [
      "Previewing people, companies or links",
      "Extra detail that is nice to have"
    ],
    "do": [
      "Use for nice-to-have previews of people or links",
      "Keep the link useful on its own"
    ],
    "dont": [
      "Anything people must see: phones cannot hover",
      "Buttons inside it"
    ],
    "a11y": [
      "The link must work on its own; the card is a bonus"
    ],
    "props": [
      [
        "name · bio · meta",
        "text",
        "The three lines."
      ]
    ],
    "code": "<HoverCard>\n  <HoverCardTrigger asChild><a href=\"/parul\">@parul</a></HoverCardTrigger>\n  <HoverCardContent>…</HoverCardContent>\n</HoverCard>",
    "file": "src/components/ui/hover-card.tsx",
    "figma": "Hover card"
  },
  {
    "slug": "tooltip",
    "name": "Tooltip",
    "group": "Overlays",
    "core": true,
    "what": "A small label that explains a control when you hover or focus it.",
    "spec": "Hover or focus the buttons. Primary surface, small text.",
    "use": [
      "Naming icon-only buttons",
      "Short extra hints (a few words)"
    ],
    "do": [
      "Name every icon-only button with a tooltip",
      "Keep it to a few words, no full stop",
      "Show keyboard shortcuts with Kbd inside it"
    ],
    "dont": [
      "Important information: people on phones never see tooltips",
      "Long sentences or links inside",
      "Tooltips on disabled buttons"
    ],
    "a11y": [
      "Shows on keyboard focus too, not only hover",
      "Ink on white passes AA easily",
      "Never the only way to learn something"
    ],
    "props": [
      [
        "side",
        "top · bottom · left · right",
        "Same as TooltipContent side."
      ],
      [
        "label",
        "text",
        "Keep it to a few words."
      ]
    ],
    "code": "<Tooltip>\n  <TooltipTrigger asChild><Button size=\"icon\" variant=\"outline\"><Trash2 /></Button></TooltipTrigger>\n  <TooltipContent>Delete invoice</TooltipContent>\n</Tooltip>",
    "file": "src/components/ui/tooltip.tsx",
    "figma": "Tooltip"
  },
  {
    "slug": "dropdown-menu",
    "name": "Dropdown menu",
    "group": "Overlays",
    "core": false,
    "what": "A list of actions that opens from a button: account menus, row actions, \"more\" menus.",
    "spec": "Popover surface, shadow-md, rows with icons and shortcuts. The same look is shared by Context menu and Menubar.",
    "use": [
      "3 to 10 related actions",
      "Row actions in tables (behind a ghost icon button)",
      "destructive items at the bottom, after a separator"
    ],
    "do": [
      "Group related actions with separators",
      "Put destructive items last, after a separator",
      "Show shortcuts on the right with Kbd style"
    ],
    "dont": [
      "Picking a value for a form: use Select",
      "Hiding the main action in a menu",
      "Menus inside menus where avoidable"
    ],
    "a11y": [
      "Arrow keys move, Enter picks, Esc closes",
      "Icons are extra: the words must make sense alone"
    ],
    "props": [
      [
        "variant",
        "default · destructive",
        "Same as DropdownMenuItem."
      ],
      [
        "label · shortcut",
        "text",
        "Shortcut is optional (showShortcut)."
      ],
      [
        "showIcon",
        "on/off",
        "Swap the icon layer for another."
      ],
      [
        "state",
        "default · highlighted · disabled",
        "Figma only."
      ]
    ],
    "code": "<DropdownMenu>\n  <DropdownMenuTrigger asChild><Button variant=\"outline\">Account</Button></DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuLabel>My account</DropdownMenuLabel>\n    <DropdownMenuSeparator />\n    <DropdownMenuItem>Profile</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>",
    "file": "src/components/ui/dropdown-menu.tsx",
    "figma": "Dropdown menu"
  },
  {
    "slug": "context-menu",
    "name": "Context menu",
    "group": "Overlays",
    "core": false,
    "what": "The menu that opens with a right-click (or long-press) on something.",
    "spec": "Right-click the box to open it.",
    "use": [
      "Shortcuts for power users on rows, files and canvas items"
    ],
    "do": [
      "Offer shortcuts to actions that are also visible elsewhere",
      "Keep the same order as the matching Dropdown menu"
    ],
    "dont": [
      "The only way to reach an action: also put it in a visible menu"
    ],
    "a11y": [
      "Also opens with Shift+F10 / the menu key"
    ],
    "props": [
      [
        "items",
        "same as Dropdown menu",
        "Reuses Dropdown menu items."
      ]
    ],
    "code": "<ContextMenu>\n  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>\n  <ContextMenuContent><ContextMenuItem>Profile</ContextMenuItem></ContextMenuContent>\n</ContextMenu>",
    "file": "src/components/ui/context-menu.tsx",
    "figma": "Context menu"
  },
  {
    "slug": "command",
    "name": "Command",
    "group": "Overlays",
    "core": false,
    "what": "A search box with a list of actions or pages under it. The ⌘K menu.",
    "spec": "A searchable list of actions, like a command palette.",
    "use": [
      "Quick jump to pages and actions",
      "Searchable lists inside Popovers (Combobox)"
    ],
    "do": [
      "Group results under headings: Suggestions, Settings",
      "Show shortcuts next to items",
      "Open it with ⌘K and show that shortcut somewhere"
    ],
    "dont": [
      "Short lists that fit on screen"
    ],
    "a11y": [
      "Arrow keys move, Enter runs",
      "Show the ⌘K shortcut with Kbd"
    ],
    "props": [
      [
        "Item: state",
        "default · highlighted · disabled",
        "highlighted = keyboard is on it."
      ],
      [
        "Item: selected",
        "false · true",
        "Tick on the right."
      ],
      [
        "Item: label · showIcon",
        "text · on/off",
        ""
      ]
    ],
    "code": "<CommandDialog>\n  <CommandInput placeholder=\"Type a command or search…\" />\n  <CommandList>\n    <CommandGroup heading=\"Suggestions\"><CommandItem>New invoice</CommandItem></CommandGroup>\n  </CommandList>\n</CommandDialog>",
    "file": "src/components/ui/command.tsx",
    "figma": "Command"
  },
  {
    "slug": "tabs",
    "name": "Tabs",
    "group": "Navigation",
    "core": true,
    "what": "Switches between views of the same thing without leaving the page.",
    "spec": "Muted track; the active tab is a card with shadow-sm.",
    "use": [
      "2 to 5 views of one object (Overview, Invoices, Settings)",
      "Views people move between often"
    ],
    "do": [
      "Use 2 to 5 short tab names, one or two words each",
      "Open the most used tab first",
      "Keep the content of each tab about the same object"
    ],
    "dont": [
      "Steps in a process: use a stepper",
      "More than 5 tabs",
      "Tabs that go to other pages: use navigation links"
    ],
    "a11y": [
      "Arrow keys move between tabs",
      "Active tab shown by fill and text colour, not colour alone",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "active",
        "false · true",
        "Code: the Tabs value decides which is active."
      ],
      [
        "label",
        "text",
        "TabsTrigger text."
      ],
      [
        "state",
        "default · focus · disabled",
        "Figma only."
      ]
    ],
    "code": "<Tabs defaultValue=\"overview\">\n  <TabsList>\n    <TabsTrigger value=\"overview\">Overview</TabsTrigger>\n    <TabsTrigger value=\"invoices\">Invoices</TabsTrigger>\n  </TabsList>\n  <TabsContent value=\"overview\">…</TabsContent>\n</Tabs>",
    "file": "src/components/ui/tabs.tsx",
    "figma": "Tabs"
  },
  {
    "slug": "sidebar",
    "name": "Sidebar",
    "group": "Navigation",
    "core": false,
    "what": "The app’s main navigation down the left side, with the workspace at the top and the user at the bottom.",
    "spec": "App navigation using the sidebar colour jobs. The button at the top collapses it to icons (also ⌘B).",
    "use": [
      "Apps with 4 or more main sections",
      "Group items under small labels"
    ],
    "do": [
      "Put the workspace at the top and the person at the bottom",
      "Group items under small labels",
      "Show the current page with the active style"
    ],
    "dont": [
      "More than 2 levels deep",
      "Marketing websites"
    ],
    "a11y": [
      "Current page has aria-current=\"page\"",
      "Collapsed sidebar shows tooltips with the names"
    ],
    "props": [
      [
        "Item: active",
        "false · true",
        "The page you are on."
      ],
      [
        "Item: state",
        "default · hover",
        "Figma only."
      ],
      [
        "Item: label",
        "text",
        "Swap the icon layer."
      ]
    ],
    "code": "<SidebarProvider>\n  <Sidebar>\n    <SidebarHeader>…</SidebarHeader>\n    <SidebarContent><SidebarGroup>…</SidebarGroup></SidebarContent>\n    <SidebarFooter>…</SidebarFooter>\n  </Sidebar>\n</SidebarProvider>",
    "file": "src/components/ui/sidebar.tsx",
    "figma": "Sidebar"
  },
  {
    "slug": "navigation-menu",
    "name": "Navigation menu",
    "group": "Navigation",
    "core": false,
    "what": "The main links of a website, with panels that open under some of them.",
    "spec": "Website-style top navigation with panels.",
    "use": [
      "Marketing sites and docs",
      "Grouping many pages under a few headings"
    ],
    "do": [
      "Use for websites and docs with a few main sections",
      "Give each link in a panel a one-line description"
    ],
    "dont": [
      "Inside an app: use Sidebar or Tabs"
    ],
    "a11y": [
      "Wrapped in nav; panels open with keyboard too"
    ],
    "props": [
      [
        "type",
        "trigger · link",
        "Trigger opens a panel; link goes to a page."
      ],
      [
        "state",
        "default · open / active",
        ""
      ],
      [
        "label",
        "text",
        ""
      ]
    ],
    "code": "<NavigationMenu>\n  <NavigationMenuList>\n    <NavigationMenuItem>\n      <NavigationMenuTrigger>Products</NavigationMenuTrigger>\n      <NavigationMenuContent>…</NavigationMenuContent>\n    </NavigationMenuItem>\n  </NavigationMenuList>\n</NavigationMenu>",
    "file": "src/components/ui/navigation-menu.tsx",
    "figma": "Navigation menu"
  },
  {
    "slug": "menubar",
    "name": "Menubar",
    "group": "Navigation",
    "core": false,
    "what": "A row of menus along the top, like File and Edit in a desktop app.",
    "spec": "A desktop-app style menu bar.",
    "use": [
      "Editors and tools with many commands"
    ],
    "do": [
      "Use the familiar order: File, Edit, View",
      "Show shortcuts next to items"
    ],
    "dont": [
      "Websites and simple apps: use navigation or buttons"
    ],
    "a11y": [
      "Arrow keys move across menus and down items"
    ],
    "props": [
      [
        "open",
        "false · true",
        "Trigger state."
      ],
      [
        "label",
        "text",
        "Menu name."
      ]
    ],
    "code": "<Menubar>\n  <MenubarMenu>\n    <MenubarTrigger>File</MenubarTrigger>\n    <MenubarContent><MenubarItem>New invoice</MenubarItem></MenubarContent>\n  </MenubarMenu>\n</Menubar>",
    "file": "src/components/ui/menubar.tsx",
    "figma": "Menubar"
  },
  {
    "slug": "breadcrumb",
    "name": "Breadcrumb",
    "group": "Navigation",
    "core": false,
    "what": "Shows where you are: the path from home to this page.",
    "spec": "Where you are. Muted links, current page in foreground.",
    "use": [
      "Pages 2 or more levels deep",
      "At the top of the page, above the title"
    ],
    "do": [
      "Place it above the page title",
      "Shorten long paths with the ellipsis",
      "Show the current page as plain text, not a link"
    ],
    "dont": [
      "On the home page",
      "As the only navigation"
    ],
    "a11y": [
      "Wrapped in nav with aria-label=\"breadcrumb\"",
      "The current page has aria-current=\"page\""
    ],
    "props": [
      [
        "level1 · level2 · page",
        "text",
        "Links, then the current page."
      ],
      [
        "showLevel2",
        "on/off",
        "Hide the middle level."
      ]
    ],
    "code": "<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href=\"/\">Home</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbPage>INV-2041</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>",
    "file": "src/components/ui/breadcrumb.tsx",
    "figma": "Breadcrumb"
  },
  {
    "slug": "pagination",
    "name": "Pagination",
    "group": "Navigation",
    "core": false,
    "what": "Moves between pages of a long list or table.",
    "spec": "Ghost buttons, the current page as outline.",
    "use": [
      "Tables and lists with many pages",
      "Show where you are (current page outlined)"
    ],
    "do": [
      "Show the current page clearly (outlined)",
      "Keep Previous and Next at the ends",
      "Use the ellipsis when there are more than 7 pages"
    ],
    "dont": [
      "Feeds people scroll through: load more instead",
      "More than 7 page links: use the ellipsis"
    ],
    "a11y": [
      "Wrapped in nav with aria-label=\"pagination\"",
      "Current page has aria-current=\"page\""
    ],
    "props": [
      [
        "type",
        "page · previous · next · ellipsis",
        "PaginationLink, Previous, Next, Ellipsis."
      ],
      [
        "active",
        "false · true",
        "isActive in code."
      ],
      [
        "number",
        "text",
        "The page number."
      ]
    ],
    "code": "<Pagination>\n  <PaginationContent>\n    <PaginationItem><PaginationPrevious href=\"#\" /></PaginationItem>\n    <PaginationItem><PaginationLink href=\"#\" isActive>2</PaginationLink></PaginationItem>\n    <PaginationItem><PaginationNext href=\"#\" /></PaginationItem>\n  </PaginationContent>\n</Pagination>",
    "file": "src/components/ui/pagination.tsx",
    "figma": "Pagination"
  },
  {
    "slug": "accordion",
    "name": "Accordion",
    "group": "Navigation",
    "core": false,
    "what": "A list of sections where each one opens to show more. Good for FAQs and long settings.",
    "spec": "Rows that open one at a time. Border between items, chevron turns when open.",
    "use": [
      "FAQs and help",
      "Optional detail people only sometimes need"
    ],
    "do": [
      "Write each trigger as a clear question or topic",
      "Open the most useful item by default",
      "Let people open one at a time for FAQs"
    ],
    "dont": [
      "Hiding things everyone needs",
      "Nesting accordions",
      "A single item: use Collapsible"
    ],
    "a11y": [
      "Triggers are buttons: Enter and Space open them",
      "The chevron is extra, the title must be clear"
    ],
    "props": [
      [
        "open",
        "false · true",
        "Code: the Accordion value."
      ],
      [
        "title · content",
        "text",
        "AccordionTrigger and AccordionContent."
      ],
      [
        "state",
        "default · focus",
        "Figma only."
      ]
    ],
    "code": "<Accordion type=\"single\" collapsible>\n  <AccordionItem value=\"refunds\">\n    <AccordionTrigger>How do refunds work?</AccordionTrigger>\n    <AccordionContent>…</AccordionContent>\n  </AccordionItem>\n</Accordion>",
    "file": "src/components/ui/accordion.tsx",
    "figma": "Accordion"
  },
  {
    "slug": "collapsible",
    "name": "Collapsible",
    "group": "Navigation",
    "core": false,
    "what": "One area with a button that shows or hides more content.",
    "spec": "Shows and hides one area. No styling of its own: you design the trigger.",
    "use": [
      "\"Show more\" lists",
      "Advanced options in a form"
    ],
    "do": [
      "Use for \"Show more\" and advanced options",
      "Show a hint of what's hidden: \"3 linked accounts\""
    ],
    "dont": [
      "Several sections: use Accordion"
    ],
    "a11y": [
      "The trigger button needs a name (aria-label) when it is icon-only"
    ],
    "props": [
      [
        "open",
        "false · true",
        "Same name in code."
      ],
      [
        "title",
        "text",
        "Header text."
      ]
    ],
    "code": "<Collapsible>\n  <CollapsibleTrigger asChild><Button variant=\"ghost\" size=\"icon\"><ChevronsUpDown /></Button></CollapsibleTrigger>\n  <CollapsibleContent>…</CollapsibleContent>\n</Collapsible>",
    "file": "src/components/ui/collapsible.tsx",
    "figma": "Collapsible"
  },
  {
    "slug": "resizable",
    "name": "Resizable",
    "group": "Layout",
    "core": false,
    "what": "Panels side by side (or stacked) that people resize by dragging the handle between them.",
    "spec": "Panels you resize by dragging the handle. Behaviour only, so it has no Figma component.",
    "use": [
      "Mail and messaging layouts",
      "Editors with a preview"
    ],
    "do": [
      "Use for split views people adjust: inbox and message, code and preview",
      "Set sensible minimum sizes so panels can't disappear",
      "Show the grab handle so people know it moves"
    ],
    "dont": [
      "Phones: there isn't room, stack the panels instead",
      "Resizing just for decoration"
    ],
    "a11y": [
      "The handle works with arrow keys",
      "Never remove the focus ring on the handle"
    ],
    "props": [
      [
        "direction",
        "horizontal · vertical",
        "Side by side or stacked."
      ],
      [
        "defaultSize",
        "% of the space",
        "Where each panel starts."
      ],
      [
        "withHandle",
        "on/off",
        "Shows the grab handle."
      ]
    ],
    "code": "<ResizablePanelGroup direction=\"horizontal\">\n  <ResizablePanel defaultSize={40}>Inbox</ResizablePanel>\n  <ResizableHandle withHandle />\n  <ResizablePanel>Message</ResizablePanel>\n</ResizablePanelGroup>",
    "file": "src/components/ui/resizable.tsx",
    "figma": null
  },
  {
    "slug": "scroll-area",
    "name": "Scroll area",
    "group": "Layout",
    "core": false,
    "what": "A box that scrolls on its own, with a slim scrollbar in the system's colours.",
    "spec": "A scrolling box with a slim, themed scrollbar. Behaviour only.",
    "use": [
      "Long lists inside a small box",
      "Menus and side panels"
    ],
    "do": [
      "Use for small boxes with long content, like tag lists",
      "Give it a fixed height so the page doesn't jump"
    ],
    "dont": [
      "The whole page: let the browser scroll it",
      "Boxes inside boxes that both scroll"
    ],
    "a11y": [
      "Works with the mouse wheel, touch and keyboard",
      "Make sure scrollable content can be focused"
    ],
    "props": [
      [
        "className",
        "height and width",
        "Give it a fixed height."
      ]
    ],
    "code": "<ScrollArea className=\"h-[200px]\">\n  {tags.map((t) => <div key={t}>{t}</div>)}\n</ScrollArea>",
    "file": "src/components/ui/scroll-area.tsx",
    "figma": null
  }
];
