import React from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { City } from '../types';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

ModuleRegistry.registerModules([AllCommunityModule]);

interface CityGridProps {
  data: City[];
  onSelect: (city: City) => void;
}

export const CityGrid: React.FC<CityGridProps> = ({ data, onSelect }) => {
  return (
     <div style={{ height: '400px', width: '100%', border: '1px solid red' }} className="ag-theme-alpine">
      <AgGridReact<City>
        rowData={data}
        columnDefs={[
          { field: 'name', headerName: 'City', sortable: true, filter: true, flex: 1 },
          { field: 'country', headerName: 'Country', sortable: true, filter: true, flex: 1 },
          { field: 'population', headerName: 'Population', sortable: true, flex: 1 }
        ]}
        animateRows={true}
        pagination={true}
        paginationPageSize={10}
        onRowClicked={(event) => event.data && onSelect(event.data)}
      />
    </div>
  );
};