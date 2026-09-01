import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScreenshotService {
    async takeScreenshot(id: number | null) {
        if (id === null) return;
        if (typeof window === 'undefined') return;

        const node = document.getElementById('screenshot');
        if (!node) return;

        const domtoimage = (await import('dom-to-image-more')).default;

        const scale = 2;

        const style = {
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: node.offsetWidth + 'px',
            height: node.offsetHeight + 'px',
            background:
                'linear-gradient(180deg, rgba(34, 34, 59, 1) 0%, rgba(74, 78, 105, 1) 100%)',
        };

        const param = {
            height: node.offsetHeight * scale,
            width: node.offsetWidth * scale,
            quality: 1,
            style,
        };

        const dataUrl = await domtoimage.toJpeg(node, param);

        const link = document.createElement('a');
        link.download = `ThatSafeSpace${id}.jpeg`;
        link.href = dataUrl;
        link.click();
    }
}
