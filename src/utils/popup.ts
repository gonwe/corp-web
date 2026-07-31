export interface IButton {
	title: string;
	style?: 'light' | 'primary' | 'danger' | 'success' | 'info' | 'warning' | 'dark' | 'link' | 'secondary';
	onclick?: () => void;
	enabled?: () => boolean;
}

export interface IDialog {
	show(title: string, message: string, buttons: IButton[], bodyStyle?: string): void;
	hide(): void;
	onHide: (callback: () => void) => void;
}

type DialogLayer = {
	title: string;
	message: string;
	buttons: IButton[];
};

export class PopupManager {
	private layers: DialogLayer[] = [];
	private currentLayer: DialogLayer;

	show(title: string, message: string, buttons: IButton[] = [{ title: '确定' }], bodyStyle = '') {
		let layer = { title, message, buttons };
		this.currentLayer = layer;
		this.layers.push(layer);
		this.native.show(title, message, buttons, bodyStyle);
		this.currentLayer = layer;
		this.native.onHide(this.onLayerHide.bind(this));

		return () => {
			if (this.currentLayer == layer) {
				this.native.hide();
			} else {
				let idx = this.layers.indexOf(layer);
				if (idx >= 0) {
					this.layers.splice(idx, 1);
				}
			}
		};
	}

	private native: IDialog;
	bindNativeDisplay(dialog: IDialog) {
		this.native = dialog;
	}

	private onLayerHide() {
		this.layers.pop();
		if (this.layers.length) {
			let top = this.layers[this.layers.length - 1];
			setTimeout(() => {
				this.currentLayer = top;
				this.native.show(top.title, top.message, top.buttons);
			}, 600);
		} else {
			this.native.onHide(null);
			this.native.hide();
		}
	}
}
