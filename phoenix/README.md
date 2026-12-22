# midnight for discord phoenix

midnight for [sunbird](https://github.com/sunbird-tools/sunbird), the client mod for discord phoenix (discord's native desktop client). phoenix has no css, so this is a separate file written in sunbird's theme syntax, not built from `src/`.

this is the working version for sunbird 0.8.7 and discord 2.0.101652. it has been checked on macos (apple silicon) only.

## install

1. in sunbird's themes tab, import this link:
   `https://raw.githubusercontent.com/refact0r/midnight-discord/master/phoenix/midnight.theme.css`
2. for the fonts, copy the `.ttf` files in [`fonts`](fonts) into a `fonts` folder inside sunbird's themes folder ("open folder" in the themes tab), then restart discord. without them the theme uses discord's own font.

the colors and the corner roundness can be changed from the gear on the theme's card.

there are no automatic updates. to update, import the link again.

figtree is licensed under the sil open font license ([`fonts/OFL-Figtree.txt`](fonts/OFL-Figtree.txt)).
