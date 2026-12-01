const RenderMdx = ({ html }) => {
  return (
    <div
      className='col-span-12 lg:col-span-8 font-in prose sm:prose-base md:prose-lg max-w-max
    prose-blockquote:bg-accent/10
    prose-blockquote:p-2
    prose-blockquote:px-6
    prose-blockquote:border-accent
    prose-blockquote:not-italic
    prose-blockquote:rounded-r-lg
    prose-li:marker:text-accent
    prose-img:rounded-xl
    prose-code:before:content-none
    prose-code:after:content-none
    dark:prose-invert
    dark:prose-blockquote:border-accentDark
    dark:prose-blockquote:bg-accentDark/10
    dark:prose-li:marker:text-accentDark'
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default RenderMdx;
