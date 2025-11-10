import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';

export function DesignSystemPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="container mx-auto max-w-7xl px-4 py-16">
          <h1 className="mb-6">Design System</h1>
          <p className="text-[#6B7280]">
            UpCycleChain's design tokens, components, and patterns—built for sustainability and accessibility.
          </p>
        </div>
      </section>

      {/* Color Palette */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-8">Color Palette</h2>
          
          <div className="space-y-8">
            {/* Primary Colors */}
            <div>
              <h3 className="mb-4">Primary Colors</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-32 bg-[#216E5A]"></div>
                  <div className="p-4">
                    <p>Forest</p>
                    <p className="text-[#6B7280]">#216E5A</p>
                    <p className="text-[#6B7280]">Primary</p>
                  </div>
                </Card>
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-32 bg-[#165445]"></div>
                  <div className="p-4">
                    <p>Forest Deep</p>
                    <p className="text-[#6B7280]">#165445</p>
                    <p className="text-[#6B7280]">Primary Dark</p>
                  </div>
                </Card>
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-32 bg-[#7A5C3E]"></div>
                  <div className="p-4">
                    <p>Clay</p>
                    <p className="text-[#6B7280]">#7A5C3E</p>
                    <p className="text-[#6B7280]">Secondary</p>
                  </div>
                </Card>
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-32 bg-[#F29F05]"></div>
                  <div className="p-4">
                    <p>Marigold</p>
                    <p className="text-[#6B7280]">#F29F05</p>
                    <p className="text-[#6B7280]">Accent</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Semantic Colors */}
            <div>
              <h3 className="mb-4">Semantic Colors</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-24 bg-[#1B9E77]"></div>
                  <div className="p-4">
                    <p>Success</p>
                    <p className="text-[#6B7280]">#1B9E77</p>
                  </div>
                </Card>
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-24 bg-[#F59E0B]"></div>
                  <div className="p-4">
                    <p>Warning</p>
                    <p className="text-[#6B7280]">#F59E0B</p>
                  </div>
                </Card>
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-24 bg-[#DC2626]"></div>
                  <div className="p-4">
                    <p>Error</p>
                    <p className="text-[#6B7280]">#DC2626</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Neutrals */}
            <div>
              <h3 className="mb-4">Neutrals</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-24 bg-[#1B1B1B]"></div>
                  <div className="p-4">
                    <p>Neutral 900</p>
                    <p className="text-[#6B7280]">#1B1B1B</p>
                  </div>
                </Card>
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-24 bg-[#6B7280]"></div>
                  <div className="p-4">
                    <p>Neutral 500</p>
                    <p className="text-[#6B7280]">#6B7280</p>
                  </div>
                </Card>
                <Card className="overflow-hidden rounded-2xl border-none shadow-sm">
                  <div className="h-24 border bg-[#FAFAF9]"></div>
                  <div className="p-4">
                    <p>Neutral 50</p>
                    <p className="text-[#6B7280]">#FAFAF9</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="bg-[#FAFAF9] py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-8">Typography</h2>
          
          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <p className="mb-2 text-[#6B7280]">Display / Headings: Space Grotesk</p>
                <p className="mb-2 text-[#6B7280]">Body / UI: Inter</p>
                <p className="text-[#6B7280]">Bengali: Noto Sans Bengali</p>
              </div>
              
              <div className="space-y-4 border-t pt-6">
                <div>
                  <h1>Heading 1 (48px/56px)</h1>
                  <p className="text-[#6B7280]">For page heroes and main titles</p>
                </div>
                <div>
                  <h2>Heading 2 (36px/44px)</h2>
                  <p className="text-[#6B7280]">For section headings</p>
                </div>
                <div>
                  <h3>Heading 3 (24px/32px)</h3>
                  <p className="text-[#6B7280]">For card titles and subsections</p>
                </div>
                <div>
                  <h4>Heading 4 (20px/28px)</h4>
                  <p className="text-[#6B7280]">For smaller headings</p>
                </div>
                <div>
                  <p>Body text (16px/24px)</p>
                  <p className="text-[#6B7280]">Default paragraph text with comfortable line height</p>
                </div>
                <div>
                  <p className="text-[14px] leading-[20px]">Small text (14px/20px)</p>
                  <p className="text-[#6B7280]">For captions and secondary information</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Spacing & Layout */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-8">Spacing & Layout</h2>
          
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-4">Spacing System</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="h-2 w-2 bg-[#216E5A]"></div>
                  <span>Base unit: 8px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-4 w-4 bg-[#216E5A]"></div>
                  <span>16px (2 units)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-6 w-6 bg-[#216E5A]"></div>
                  <span>24px (3 units)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-8 w-8 bg-[#216E5A]"></div>
                  <span>32px (4 units)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-[#216E5A]"></div>
                  <span>48px (6 units)</span>
                </div>
              </div>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-4">Border Radius</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[#216E5A]"></div>
                  <span>12px (rounded-lg)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[#216E5A]"></div>
                  <span>16px (rounded-xl)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-[#216E5A]"></div>
                  <span>20px (rounded-2xl)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-[#216E5A]"></div>
                  <span>Full (rounded-full)</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="bg-[#FAFAF9] py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-8">Components</h2>
          
          <div className="space-y-8">
            {/* Buttons */}
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-6">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <Button size="lg">Primary Large</Button>
                <Button>Primary Medium</Button>
                <Button size="sm">Primary Small</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </Card>

            {/* Badges */}
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-6">Badges</h3>
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge className="bg-[#1B9E77]">Success</Badge>
                <Badge className="bg-[#F29F05]">Warning</Badge>
              </div>
            </Card>

            {/* Inputs */}
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-6">Form Elements</h3>
              <div className="max-w-md space-y-4">
                <Input placeholder="Default input" />
                <Input placeholder="With icon" className="pl-10" />
                <Input type="email" placeholder="Email input" />
                <Input disabled placeholder="Disabled input" />
              </div>
            </Card>

            {/* Cards */}
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-6">Card Variants</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="p-6">
                  <h4 className="mb-2">Default Card</h4>
                  <p className="text-[#6B7280]">Standard card with shadow</p>
                </Card>
                <Card className="border-[#216E5A]/20 bg-[#216E5A]/5 p-6">
                  <h4 className="mb-2">Tinted Card</h4>
                  <p className="text-[#6B7280]">With background tint</p>
                </Card>
                <Card className="border-l-4 border-[#216E5A] p-6">
                  <h4 className="mb-2">Accent Border</h4>
                  <p className="text-[#6B7280]">Left accent border</p>
                </Card>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-8">Accessibility Guidelines</h2>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-4">WCAG AA Compliance</h3>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Minimum contrast ratio 4.5:1 for normal text</li>
                <li>• Minimum contrast ratio 3:1 for large text</li>
                <li>• Visible focus indicators on all interactive elements</li>
                <li>• All clickable areas ≥44px touch target</li>
              </ul>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h3 className="mb-4">Best Practices</h3>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Semantic HTML structure</li>
                <li>• Descriptive aria-labels for icons and buttons</li>
                <li>• Keyboard navigation support</li>
                <li>• Screen reader friendly content</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CSS Variables */}
      <section className="bg-[#FAFAF9] py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-8">CSS Variables</h2>
          
          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
            <pre className="overflow-x-auto text-sm">
              <code>{`:root {
  /* Brand Colors */
  --forest: #216E5A;
  --forest-deep: #165445;
  --clay: #7A5C3E;
  --marigold: #F29F05;
  
  /* Semantic */
  --success: #1B9E77;
  --warning: #F59E0B;
  --error: #DC2626;
  
  /* Neutrals */
  --neutral-900: #1B1B1B;
  --neutral-500: #6B7280;
  --neutral-50: #FAFAF9;
  
  /* Spacing */
  --spacing-base: 8px;
  
  /* Radius */
  --radius: 0.75rem;
}`}</code>
            </pre>
          </Card>
        </div>
      </section>
    </div>
  );
}
