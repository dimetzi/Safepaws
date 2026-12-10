import { useState } from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

export default function LocationItem({
    location,
    isFavorite,
    onToggleFavorite,
}) {
    const [open, setOpen] = useState(false);

    const handleWebsiteClick = (e) => {
        e.stopPropagation();
        window.open(
            `https://www.google.com/search?q=${encodeURIComponent(location.name)}`,
            '_blank',
        );
    };

    const handleFavoriteClick = (e) => {
        e.stopPropagation();
        onToggleFavorite(location.id);
    };

    return (
        <>
            <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                <TableCell>
                    <IconButton
                        aria-label="expand row"
                        size="small"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                </TableCell>
                <TableCell component="th" scope="row">
                    {location.name}
                </TableCell>
                <TableCell align="left">
                    {location.city}
                </TableCell>
                <TableCell
                    align="left"
                    sx={{
                        maxWidth: '200px',
                    }}
                >
                    {location.address_line}
                </TableCell>
                <TableCell align="right">
                    <Box>
                        <IconButton
                            onClick={handleFavoriteClick}
                            sx={{
                                marginRight: '10px',
                                color: isFavorite ? '#f44336' : '#ddd',
                                '&:hover': {
                                    color: '#f44336',
                                },
                            }}
                        >
                            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                        </IconButton>
                        <Button
                            variant="contained"
                            size="small"
                            onClick={handleWebsiteClick}
                            sx={{
                                backgroundColor: '#334155',
                                color: '#ffffff',
                                '&:hover': {
                                    backgroundColor: '#42a5f5',
                                },
                            }}
                        >
                            Search
                        </Button>
                    </Box>
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
                    <Collapse in={open} timeout="auto" unmountOnExit mountOnEnter={true}>
                        <Box sx={{ margin: 1 }}>
                            <Typography variant="h6" gutterBottom component="div">
                                Location Details
                            </Typography>
                            <Table size="small" aria-label="location details">
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ fontSize: '16px' }}>
                                            <strong>Key</strong>
                                        </TableCell>
                                        <TableCell sx={{ fontSize: '16px' }}>
                                            <strong>Value</strong>
                                        </TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {Object.keys(location).map((key) => (
                                        <TableRow key={key}>
                                            <TableCell component="th" scope="row">
                                                <strong>{key}</strong>
                                            </TableCell>
                                            <TableCell>{location[key]}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    );
}
