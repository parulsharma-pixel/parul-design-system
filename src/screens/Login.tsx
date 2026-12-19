import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { BrandMark } from "@/screens/Brand";

export function Login() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-24 p-24 md:p-40">
        <div className="flex items-center gap-8 type-body-strong">
          <BrandMark />
          Parul Studio
        </div>
        <div className="flex flex-1 items-center justify-center">
          <Card className="w-full max-w-[400px]">
            <CardHeader>
              <CardTitle className="type-h2">Welcome back</CardTitle>
              <CardDescription>Log in to see your research and insights.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-24" onSubmit={(e) => e.preventDefault()}>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input id="email" type="email" placeholder="you@studio.com" defaultValue="parul@studio.com" />
                  </Field>
                  <Field>
                    <div className="flex items-center justify-between">
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <a href="#login" className="type-small text-muted-foreground underline-offset-4 hover:underline">
                        Forgot password?
                      </a>
                    </div>
                    <Input id="password" type="password" defaultValue="design-system" />
                  </Field>
                  <div className="flex items-center gap-8">
                    <Checkbox id="remember" defaultChecked />
                    <Label htmlFor="remember">Keep me logged in</Label>
                  </div>
                </FieldGroup>
                <div className="flex flex-col gap-12">
                  <Button type="submit" className="w-full">
                    Log in <ArrowRightIcon />
                  </Button>
                  <div className="flex items-center gap-12 type-small text-muted-foreground">
                    <Separator className="flex-1" /> or <Separator className="flex-1" />
                  </div>
                  <Button variant="outline" className="w-full">
                    Continue with Google
                  </Button>
                </div>
                <p className="text-center type-small text-muted-foreground">
                  New here?{" "}
                  <a href="#login" className="text-foreground underline underline-offset-4">
                    Create an account
                  </a>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="relative hidden flex-col justify-end gap-24 overflow-hidden bg-primary p-40 text-primary-foreground lg:flex">
        <div className="absolute -right-96 -top-96 size-[480px] rounded-full bg-ai" />
        <div className="absolute right-96 top-[260px] size-[160px] rounded-full bg-ai-soft opacity-80" />
        <div className="relative flex max-w-[440px] flex-col gap-16">
          <Badge variant="ai" className="w-fit">
            <SparklesIcon /> New: AI research assistant
          </Badge>
          <p className="type-display">Turn interviews into decisions, in minutes.</p>
          <p className="type-body-large opacity-70">
            Upload your calls. Parul Studio finds the themes, quotes and next steps for you.
          </p>
        </div>
      </div>
    </div>
  );
}
