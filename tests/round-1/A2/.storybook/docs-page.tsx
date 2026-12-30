import { Controls, Description, Primary, Stories, Subtitle, Title, useOf } from '@storybook/addon-docs/blocks';

/**
 * The Docs page of every component. With `parameters.playground`, the first story is only
 * for trying the controls, so it stays at the top and is left out of the list below.
 */
export function DocsPage() {
  const { preparedMeta } = useOf('meta', ['meta']);
  const playground = Boolean(preparedMeta.parameters.playground);

  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <Controls />
      <Stories includePrimary={!playground} />
    </>
  );
}
