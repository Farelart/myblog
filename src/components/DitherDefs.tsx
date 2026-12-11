// Dither patterns shared by every drawing on the page (card thumbnails,
// covers, article figures). The colour tokens point at them, for example
// `--art-yellow: url(#dither-dense)`, so a highlight reads as a tone of
// white dots on black, like the portrait, instead of a colour.
export function DitherDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        {/* one dot in four */}
        <pattern id="dither-dense" width="2" height="2" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#fff" />
        </pattern>
        {/* one dot in nine */}
        <pattern id="dither-sparse" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#fff" />
        </pattern>
        {/* fine diagonal hatch */}
        <pattern id="dither-hatch" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#fff" />
          <rect x="1" y="1" width="1" height="1" fill="#fff" />
        </pattern>
      </defs>
    </svg>
  );
}
