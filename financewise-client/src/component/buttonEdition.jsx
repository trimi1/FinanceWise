import React from "react";

export const ButtonCancelChanges = ({ onClick, isInactive, styleCSS }) => {
  return (
    <button onClick={onClick} disabled={isInactive} className={styleCSS}> 
        <h2 >Annuler les changements</h2>
        <i className='bx bx-undo'></i>
    </button>
  );
};

export const ButtonDeleteChanges = ({length, element, onClick, isInactive, styleCSS}) => {
  return (
    <button onClick={onClick} disabled={isInactive} className={styleCSS}>
      <h2>{`Supprimer ${length} ${element} `}</h2>
      <i className='bx bx-x img-action text-red-light'></i>
    </button>
  );
}

export const ButtonConfirmChanges = ({length, onClick, isInactive, styleCSS}) => { 
  return (
    <button onClick={onClick} disabled={isInactive} className={styleCSS}>
      <h2>{`Valider ${length} changements`}</h2>
      <i className='bx bx-badge-check text-green'></i>
    </button>
  );
}