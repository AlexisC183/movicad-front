import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import DialogContext from './DialogContext';
import DefaultDialog from './components/DefaultDialog';
import NoLoginHeader from './components/NoLoginHeader';
import Footer from './components/Footer';

const NoLoginLayout = () => {
  const [
    dialogChildren,
    setDialogChildren
  ] = useState<React.ReactNode | undefined>(undefined);

  return (
    <>
      {
        dialogChildren && (
          <DefaultDialog onDismiss={ () => setDialogChildren(undefined) }>
            { dialogChildren }
          </DefaultDialog>
        )
      }
      <div className='stack-layout' inert={ !!dialogChildren }>
        <NoLoginHeader/>
        <DialogContext.Provider value={ setDialogChildren }>
          <Outlet/>
        </DialogContext.Provider>
        <Footer/>
      </div>
    </>
  );
};

export default NoLoginLayout;
