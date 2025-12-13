import { CardMedia } from '@mui/material'
import React from 'react'

export const FilmsCardImg = ({films } : any) => {
  return (
    <CardMedia
          sx={{ height: 500, width : "100%"}}
          image={films}
          title="green iguana"
        />
  )
}
