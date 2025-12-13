import { Typography } from '@mui/material'
import React from 'react'

export const FilmsCardAreaTitle = ({films} : any) => {
  return (
    <Typography gutterBottom variant="h5" component="div" sx={{color : '#fff'}}>
            {films}
          </Typography>
  )
}
