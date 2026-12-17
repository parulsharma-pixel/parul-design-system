import * as React from "react";
import { AspectRatio as P } from "radix-ui";

const AspectRatio = (props: React.ComponentProps<typeof P.Root>) => <P.Root data-slot="aspect-ratio" {...props} />;

export { AspectRatio };
