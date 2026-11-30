import Dialog from './Dialog';
import { consts } from '../shared';

const DefaultDialog = ({
  children, onDismiss
}: {
  children?: React.ReactNode,
  onDismiss?: () => void
}) =>
  <Dialog
    classes={ {
      bottomButton: 'primary-btn',
      childrenDiv: 'dialog-children',
      cornerButton: 'secondary-round-btn',
      dialog: 'dialog'
    } }
    styles={ { cornerButtonIcon: { size: consts.FONT_SIZE } } }
    onDismiss={ onDismiss }
  >
    { children }
  </Dialog>

export default DefaultDialog;
