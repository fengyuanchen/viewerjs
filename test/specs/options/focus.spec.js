describe('focus (option)', () => {
  it('should be enabled by default', (done) => {
    const image = window.createImage();
    const viewer = new Viewer(image, {
      // XXX: The `focus` option is disabled globally in the `helpers.js`.
      focus: true,

      viewed() {
        expect(document.activeElement).to.equal(viewer.items[viewer.index]);
        viewer.hide(true);
        done();
      },
    });

    expect(viewer.options.focus).to.be.true;
    viewer.show();
  });

  it('should be disabled', (done) => {
    const image = window.createImage();
    const viewer = new Viewer(image, {
      focus: false,

      viewed() {
        expect(document.activeElement).to.not.equal(viewer.items[viewer.index]);
        viewer.hide(true);
        done();
      },
    });

    expect(viewer.options.focus).to.be.false;
    viewer.show();
  });

  it('should restore the focus when the viewer is hidden', (done) => {
    const image = window.createImage({ tabindex: 0 });
    const viewer = new Viewer(image, {
      focus: true,

      viewed() {
        expect(document.activeElement).to.not.equal(image);
        viewer.hide(true);
      },

      hidden() {
        expect(document.activeElement).to.equal(image);
        done();
      },
    });

    image.focus();
    viewer.show();
  });

  it('should not activate the restored element when close the viewer with the "Enter" key', (done) => {
    const image = window.createImage({ tabindex: 0 });
    const event = window.createEvent('keydown', {
      key: 'Enter',
      keyCode: 13,
    });
    const viewer = new Viewer(image, {
      focus: true,
      transition: false,

      viewed() {
        viewer.button.dispatchEvent(event);
        expect(viewer.isShown).to.be.false;
        expect(document.activeElement).to.equal(image);
        expect(event.defaultPrevented).to.be.true;
        done();
      },
    });

    image.focus();
    viewer.show();
  });

  it('should not move the focus when it is already outside of the viewer', (done) => {
    const image = window.createImage({ tabindex: 0 });
    const other = window.createImage({ tabindex: 0 });
    const viewer = new Viewer(image, {
      focus: true,

      viewed() {
        other.focus();
        viewer.hide(true);
      },

      hidden() {
        expect(document.activeElement).to.equal(other);
        done();
      },
    });

    image.focus();
    viewer.show();
  });

  it('should be disabled when the `keyboard` option to set to `false`', () => {
    const image = window.createImage();
    const viewer = new Viewer(image, {
      keyboard: false,
      focus: true,
    });

    expect(viewer.options.focus).to.be.false;
  });
});
