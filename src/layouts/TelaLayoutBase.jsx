import { Box, Typography } from "@mui/material"

export const TelaLayoutBase = ( { children, titulo, subtitulo }) => {
    return(
        <Box height={'100%'} display={"flex"} flexDirection={'column'}>
            <Box display={'flex'} flexDirection={'row'} marginBlockStart={'4vh'} alignItems={'flex-end'}>
                <Typography variant='h4' color='corTextoPrimario' fontWeight='bold'>
                    {titulo}
                </Typography>

                <Typography variant='h6' color='corTextoPrimario'>
                    {subtitulo}
                </Typography>
            </Box>

            <Box marginTop={'5vh'}> 
                {children}
            </Box>
        </Box>
    )

}