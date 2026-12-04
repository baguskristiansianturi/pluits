# Instagram Feed image specifications

This document is the source of truth for the PLUITS Create → Post photo composer.

The composer exports every selected photo to a 1080 px wide frame using one of Instagram's supported Feed aspect ratios:

| Feed frame | Aspect ratio | Export dimensions |
|---|---:|---:|
| Tall portrait | 3:4 | 1080 × 1440 px |
| Portrait | 4:5 | 1080 × 1350 px |
| Square | 1:1 | 1080 × 1080 px |
| Landscape | 1.91:1 | 1080 × 566 px |

## Rules used by PLUITS

- The user chooses the frame; PLUITS crops the source image to that frame.
- The exported image is exactly the selected dimension in the table.
- Every image in a multi-photo Feed post uses the same selected frame.
- The published Feed card and the opened post viewer retain the selected aspect ratio.
- The source image is not allowed to dictate an unsupported output ratio.
- These are Feed photo dimensions. Reels and Stories use a separate 9:16 workflow and are not changed by this document.

Instagram's Help Center range for Feed photos is 1.91:1 landscape through 3:4 portrait, at up to 1080 px wide. The 4:5, square, and landscape values above are fixed exports within that supported range.

Reference: Instagram Help Center, “Image resolution of photos you share on Instagram” (checked 4 November 2026): https://help.instagram.com/1631821640426723/
