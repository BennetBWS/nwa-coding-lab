# Images — CRAFT BEER BOX

## Unsplash Image References

| Section | Description | Unsplash URL |
|---------|-------------|--------------|
| Hero | クラフトビールのイメージ | https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=2000&q=80 |
| Beer Card 1 | Hazy Horizon IPA | https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=400&q=80 |
| Beer Card 2 | Golden Wheat Ale | https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&q=80 |
| Beer Card 3 | Amber Route Ale | https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80 |
| Beer Card 4 | Citrus Burst Pale Ale | https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&q=80 |

## Notes

- All images are loaded directly from Unsplash CDN via URL parameters (`w` for width, `q` for quality).
- Hero image uses `loading="eager"` for above-the-fold performance.
- Beer card images use `loading="lazy"` for deferred loading.
- To use local images, download the above URLs and update the `src` attributes in `index.html`.
