import preview from '../../../.storybook/preview';
import { Badge } from './badge';
import { Button } from './button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card';

const meta = preview.meta({
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: { size: { control: 'select', options: ['default', 'sm'] } },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Project Alpha</CardTitle>
        <CardDescription>Design system rollout, phase 1.</CardDescription>
      </CardHeader>
      <CardContent>8 components ready, tokens coming in Week 2.</CardContent>
      <CardFooter>
        <Button size="sm">View project</Button>
      </CardFooter>
    </Card>
  ),
});

export const Default = meta.story({});

export const Small = meta.story({ args: { size: 'sm' } });

export const WithAction = meta.story({
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
        <CardAction>
          <Badge variant="secondary">New</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>Review them before the end of the day.</CardContent>
    </Card>
  ),
});

export const ContentOnly = meta.story({
  render: (args) => (
    <Card {...args} className="w-80">
      <CardContent>A card with just some content and no header or footer.</CardContent>
    </Card>
  ),
});
