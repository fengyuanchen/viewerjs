describe('button (option)', () => {
  it('should show a close button and hide the viewer on click the button by default', (done) => {
    const image = window.createImage();
    const viewer = new Viewer(image, {
      shown() {
        const { button } = viewer;

        expect(window.getComputedStyle(button).display).to.not.equal('none');
        expect(button.hasAttribute('aria-hidden')).to.false;
        expect(button.className).to.include('viewer-close');
        expect(button.getAttribute('aria-label')).to.equal('Close');
        button.click();
      },

      hidden() {
        done();
      },
    });

    expect(viewer.options.button).to.be.true;
    viewer.show();
  });

  it('should hide the button', (done) => {
    const image = window.createImage();
    const viewer = new Viewer(image, {
      button: false,

      shown() {
        expect(window.getComputedStyle(viewer.button).display).to.equal('none');
        expect(viewer.button.getAttribute('aria-hidden')).to.equal('true');
        viewer.hide(true);
        done();
      },
    });

    expect(viewer.options.button).to.be.false;
    viewer.show();
  });

  it('should show a fullscreen button and enter modal mode on click the button in inline mode', (done) => {
    const image = window.createImage();
    const viewer = new Viewer(image, {
      inline: true,

      ready() {
        const { button } = viewer;

        expect(window.getComputedStyle(button).display).to.not.equal('none');
        expect(button.className).to.include('viewer-fullscreen');
        expect(button.className).to.not.include('viewer-fullscreen-exit');
        expect(viewer.fulled).to.be.false;
        expect(button.getAttribute('aria-label')).to.equal('Full screen');
        viewer.button.click();
        expect(button.className).to.include('viewer-fullscreen-exit');
        expect(button.getAttribute('aria-label')).to.equal('Exit full screen');
        expect(viewer.fulled).to.be.true;
        viewer.exit();
        done();
      },
    });
  });

  it('should show a exit fullscreen button and exit modal mode on click the button when fulled in inline mode', (done) => {
    const image = window.createImage();
    const viewer = new Viewer(image, {
      inline: true,

      ready() {
        const { button } = viewer;

        expect(window.getComputedStyle(button).display).to.not.equal('none');
        viewer.button.click();
        expect(button.className).to.include('viewer-fullscreen-exit');
        expect(viewer.fulled).to.be.true;
        viewer.button.click();
        expect(button.className).to.not.include('viewer-fullscreen-exit');
        expect(viewer.fulled).to.be.false;
        done();
      },
    });
  });
});
