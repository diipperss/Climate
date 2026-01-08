import { DataGrid } from '@mui/x-data-grid';
import React, {useContext, useState} from 'react';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'Date',
    headerName: 'Request Date',
    width: 160,
    editable:true
  },
  {
    field: 'Name',
    headerName: 'Company Name',
    width: 190,
    editable:true
  },
  {
    field: 'carbon',
    headerName: 'Carbon Price (SGD/Tonnes)',
    type: 'number',
    width: 210,
    editable:true
  },
  {
    field: 'qty',
    headerName: 'Carbon Quantity',
    width: 130,
    editable:true
  },
  {
    field: 'reason',
    headerName: 'Requesting Reason',
    width: 190,
    editable:true
  },
  {
    field: 'type',
    headerName: 'Request Type (Buy/Sell)',
    width: 180,
    editable:true
  },
];

const rows = [
  {
    id: 1,
    Date: '2026-01-05',
    Name: 'Green Energy Ltd',
    carbon: 42.5,
    qty: 100,
    reason: 'Offset corporate emissions',
    type: 'Buy',
  },
  {
    id: 2,
    Date: '2026-01-06',
    Name: 'EcoTech Solutions',
    carbon: 40.0,
    qty: 50,
    reason: 'Carbon trading investment',
    type: 'Sell',
  },
  {
    id: 3,
    Date: '2026-01-07',
    Name: 'SolarCorp',
    carbon: 45.2,
    qty: 200,
    reason: 'Offset factory emissions',
    type: 'Buy',
  },
  {
    id: 4,
    Date: '2026-01-08',
    Name: 'BioFuel Inc',
    carbon: 38.7,
    qty: 150,
    reason: 'Sell excess credits',
    type: 'Sell',
  },
  {
    id: 5,
    Date: '2026-01-09',
    Name: 'CleanAir Ventures',
    carbon: 41.8,
    qty: 80,
    reason: 'Offset vehicle emissions',
    type: 'Buy',
  },
  {
    id: 6,
    Date: '2026-01-10',
    Name: 'Green Future Ltd',
    carbon: 39.5,
    qty: 120,
    reason: 'Corporate sustainability initiative',
    type: 'Buy',
  },
  {
    id: 7,
    Date: '2026-01-11',
    Name: 'EcoTrade Corp',
    carbon: 43.0,
    qty: 60,
    reason: 'Sell excess carbon credits',
    type: 'Sell',
  },
  {
    id: 8,
    Date: '2026-01-12',
    Name: 'PlanetCare Ltd',
    carbon: 44.1,
    qty: 90,
    reason: 'Offset office emissions',
    type: 'Buy',
  },
  {
    id: 9,
    Date: '2026-01-13',
    Name: 'Renewable Energy Group',
    carbon: 37.8,
    qty: 110,
    reason: 'Sell old credits',
    type: 'Sell',
  },
  {
    id: 10,
    Date: '2026-01-14',
    Name: 'EcoSolutions',
    carbon: 46.2,
    qty: 75,
    reason: 'Offset logistics emissions',
    type: 'Buy',
  },
];


export default function DataGridTable({onRowSelect}) {

  return (
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5]}
        checkboxSelection
        disableRowSelectionOnClick
      />
  );
}
